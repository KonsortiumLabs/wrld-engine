import { NextResponse } from "next/server";

type InquiryPayload = {
  name?: string;
  email?: string;
  brandName?: string;
  website?: string;
  buildGoal?: string;
  audience?: string;
  desiredPackage?: string;
  budget?: string;
  timeline?: string;
  notes?: string;
  companyUrl?: string;
};

const maxLengths: Record<keyof InquiryPayload, number> = {
  name: 120,
  email: 180,
  brandName: 160,
  website: 240,
  buildGoal: 2000,
  audience: 700,
  desiredPackage: 80,
  budget: 80,
  timeline: 80,
  notes: 2000,
  companyUrl: 240,
};

function normalizePayload(payload: InquiryPayload) {
  return Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [
      key,
      String(value || "")
        .trim()
        .slice(0, maxLengths[key as keyof InquiryPayload] || 1000),
    ]),
  ) as InquiryPayload;
}

function isValidEmail(value = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value = "") {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildEmailHtml(payload: InquiryPayload) {
  const rows = Object.entries(payload)
    .map(
      ([key, value]) =>
        `<tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:700;">${escapeHtml(
          key,
        )}</td><td style="padding:8px;border-bottom:1px solid #ddd;">${escapeHtml(
          String(value || ""),
        )}</td></tr>`,
    )
    .join("");

  return `<h1>New WRLD Engine inquiry</h1><table style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;">${rows}</table>`;
}

async function postLeadWebhook(payload: InquiryPayload) {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (!webhookUrl) return null;

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: "wrldengine.com",
      submittedAt: new Date().toISOString(),
      lead: payload,
    }),
  });

  if (!response.ok) {
    throw new Error(`Lead webhook failed with ${response.status}`);
  }

  return "webhook";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const rawPayload = isJson
    ? ((await request.json()) as InquiryPayload)
    : (Object.fromEntries((await request.formData()).entries()) as InquiryPayload);
  const payload = normalizePayload(rawPayload);

  if (payload.companyUrl) {
    return NextResponse.json({ ok: true, delivery: "filtered" });
  }

  if (
    !payload.name ||
    !isValidEmail(payload.email) ||
    !payload.brandName ||
    !payload.buildGoal ||
    !payload.audience
  ) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "hello@wrldengine.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "WRLD Engine <hello@wrldengine.com>";

  const deliveries: string[] = [];

  try {
    const webhookDelivery = await postLeadWebhook(payload);
    if (webhookDelivery) deliveries.push(webhookDelivery);
  } catch (error) {
    console.error("Lead webhook delivery failed", error);
  }

  if (!resendApiKey) {
    console.info("WRLD Engine inquiry received without RESEND_API_KEY", payload);
    if (!isJson) {
      return NextResponse.redirect(new URL("/request?submitted=1", request.url), 303);
    }
    return NextResponse.json({
      ok: true,
      delivery: deliveries.length ? deliveries : ["logged"],
    });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: payload.email,
      subject: `WRLD request: ${payload.brandName}`,
      html: buildEmailHtml(payload),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Resend delivery failed", error);
    return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
  }

  deliveries.push("email");

  if (!isJson) {
    return NextResponse.redirect(new URL("/request?submitted=1", request.url), 303);
  }

  return NextResponse.json({ ok: true, delivery: deliveries });
}
