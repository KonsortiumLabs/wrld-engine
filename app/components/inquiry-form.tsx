"use client";

import { FormEvent, useState } from "react";

const packages = ["Starter WRLD", "Activation WRLD", "Custom WRLD", "Not sure yet"];
const budgets = [
  "Under $2,500",
  "$2,500-$5,000",
  "$5,000-$10,000",
  "$10,000-$25,000",
  "$25,000+",
];
const timelines = ["ASAP", "This month", "1-3 months", "Exploring"];

type InquiryFormProps = {
  initialPackage: string;
  submitted?: boolean;
};

export function InquiryForm({ initialPackage, submitted = false }: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    submitted ? "success" : "idle",
  );
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("desiredPackage", selectedPackage);

    const response = await fetch("/api/inquiries", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData.entries())),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      setStatus("success");
      window.dispatchEvent(new Event("wrld-inquiry-submitted"));
      if ("gtag" in window && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead");
      }
      if ("fbq" in window && typeof window.fbq === "function") {
        window.fbq("track", "Lead");
      }
      form.reset();
      setSelectedPackage("Not sure yet");
      return;
    }

    setStatus("error");
  }

  return (
    <section className="section inquiry" id="inquiry" aria-labelledby="inquiry-title">
      <div className="inquiry-copy">
        <p className="section-kicker">Private build request</p>
        <h2 id="inquiry-title">Build profile.</h2>
        <p>
          Give us the context we need to understand the brand, the audience,
          and the first version worth launching.
        </p>
      </div>
      <form
        className="inquiry-form"
        action="/api/inquiries"
        method="post"
        onSubmit={onSubmit}
      >
        <input
          className="hidden-field"
          name="companyUrl"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div className="field-row">
          <label>
            Name
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
        </div>
        <label>
          Company / brand / artist / venue
          <input name="brandName" required />
        </label>
        <label>
          Website or social link
          <input name="website" type="url" placeholder="https://" />
        </label>
        <label>
          What are you building?
          <textarea name="buildGoal" required rows={3} />
        </label>
        <label>
          Who is the audience?
          <input name="audience" required />
        </label>
        <div className="field-row">
          <label>
            Desired package
            <select
              name="desiredPackage"
              value={selectedPackage}
              onChange={(event) => setSelectedPackage(event.target.value)}
            >
              {packages.map((pkg) => (
                <option key={pkg}>{pkg}</option>
              ))}
            </select>
          </label>
          <label>
            Budget range
            <select name="budget" defaultValue="$5,000-$10,000">
              {budgets.map((budget) => (
                <option key={budget}>{budget}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Timeline
          <select name="timeline" defaultValue="This month">
            {timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </label>
        <label>
          Notes
          <textarea name="notes" rows={3} />
        </label>
        <button className="button button-primary" disabled={status === "loading"} type="submit">
          {status === "loading" ? "Sending..." : "Submit WRLD Request"}
        </button>
        {status === "success" ? (
          <p className="form-message success">
            Your WRLD request has been received. We&apos;ll review it and follow up
            if it feels aligned.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="form-message error">
            Something did not send. Please email hello@wrldengine.com.
          </p>
        ) : null}
      </form>
    </section>
  );
}
