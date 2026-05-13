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
};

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

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const payload = isJson
    ? ((await request.json()) as InquiryPayload)
    : (Object.fromEntries((await request.formData()).entries()) as InquiryPayload);

  if (!payload.name || !payload.email || !payload.brandName || !payload.buildGoal) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "hello@wrldengine.com";
  const from =
    process.env.CONTACT_FROM_EMAIL || "WRLD Engine <hello@wrldengine.com>";

  if (!resendApiKey) {
    console.info("WRLD Engine inquiry received without RESEND_API_KEY", payload);
    if (!isJson) {
      return NextResponse.redirect(new URL("/request?submitted=1", request.url), 303);
    }
    return NextResponse.json({ ok: true, delivery: "logged" });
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

  if (!isJson) {
    return NextResponse.redirect(new URL("/request?submitted=1", request.url), 303);
  }

  return NextResponse.json({ ok: true, delivery: "email" });
}
