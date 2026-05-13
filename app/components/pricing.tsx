"use client";

import { useState } from "react";
import { packageActionUrl, siteConfig } from "@/src/config/site";

type BillingMode = "monthly" | "annual";

export function Pricing() {
  const [billingMode, setBillingMode] = useState<BillingMode>("monthly");

  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="pricing-head">
        <div className="section-heading">
          <p className="section-kicker">Packages</p>
          <h2 id="pricing-title">Launch your WRLD.</h2>
          <p>
            Start with the system you need now. Add modules as your audience,
            campaign, or community grows.
          </p>
        </div>
        <div className="billing-toggle" aria-label="Billing period">
          <button
            className={billingMode === "monthly" ? "active" : ""}
            type="button"
            onClick={() => setBillingMode("monthly")}
          >
            Monthly
          </button>
          <button
            className={billingMode === "annual" ? "active" : ""}
            type="button"
            onClick={() => setBillingMode("annual")}
          >
            Annual · 2 months free
          </button>
        </div>
      </div>

      <div className="pricing-grid">
        {siteConfig.packages.map((pkg) => (
          <article
            className={`pricing-card ${pkg.featured ? "featured" : ""}`}
            key={pkg.key}
          >
            {pkg.badge ? <div className="pill">{pkg.badge}</div> : null}
            <h3>{pkg.name}</h3>
            <p className="package-audience">{pkg.audience}</p>
            <div className="price-stack">
              <p className="setup-price">{pkg.setupPrice}</p>
              <div className="support-price">
                <strong>
                  {billingMode === "monthly" ? pkg.monthlyPrice : pkg.annualPrice}
                </strong>
                {billingMode === "annual" ? <span>{pkg.annualNote}</span> : null}
              </div>
            </div>
            <ul>
              {pkg.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className="button button-secondary" href={packageActionUrl(pkg.key)}>
              {pkg.cta}
            </a>
          </article>
        ))}
      </div>

      <p className="support-note">
        Monthly support covers hosting oversight, light updates, bug fixes,
        basic reporting, and keeping your WRLD live.
      </p>

      <div className="addons-panel">
        <div>
          <p className="section-kicker">Add what your WRLD needs</p>
          <h3>Scale the deployment around the campaign.</h3>
          <p>
            Add modules when the WRLD needs more integrations, analytics,
            support, creative direction, or launch strategy.
          </p>
        </div>
        <div className="addons-grid">
          {siteConfig.addOns.map(([name, price]) => (
            <div className="addon-row" key={name}>
              <span>{name}</span>
              <strong>{price}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
