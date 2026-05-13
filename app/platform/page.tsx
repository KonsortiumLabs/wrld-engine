import type { Metadata } from "next";
import { ActionLoop } from "@/app/components/action-loop";
import { FeatureGrid } from "@/app/components/feature-grid";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { PageHero } from "@/app/components/page-hero";
import { ProductTheater } from "@/app/components/product-theater";
import { SiteCta } from "@/app/components/site-cta";
import { WhatIsWrld } from "@/app/components/what-is-wrld";

export const metadata: Metadata = {
  title: "Platform | WRLD Engine",
  description:
    "The engine behind interactive brand WRLDs: profiles, claims, proof, media, ranks, rewards, admin review, metrics, and white-label deployment.",
};

const operatorSignals = [
  "Users",
  "Proofs",
  "Content",
  "Cities",
  "Roles",
  "Campaigns",
  "Approvals",
  "Rewards",
  "Conversion",
];

export default function PlatformPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Platform"
          title="The engine behind interactive brand WRLDs."
          copy="WRLD Engine gives brands the tools to collect participation, reward action, and turn community energy into visible proof."
          secondaryLabel="View Pricing"
          secondaryHref="/pricing"
        />
        <WhatIsWrld />
        <section className="section">
          <div className="section-heading">
            <p className="section-kicker">Core system</p>
            <h2>Profiles, claims, proof, media, ranks, rewards.</h2>
            <p>
              Audience joins. A profile becomes identity. Claims create place
              and role. Proof turns action into signal. Admin review keeps the
              WRLD intentional.
            </p>
          </div>
          <ProductTheater />
        </section>
        <FeatureGrid />
        <section className="section">
          <div className="section-heading">
            <p className="section-kicker">Incentive loop</p>
            <h2>Join → Claim → Prove → Earn → Unlock → Return.</h2>
          </div>
          <ActionLoop />
        </section>
        <section className="operator-section">
          <div>
            <p className="section-kicker">Admin + metrics</p>
            <h2>Operators see the movement as it happens.</h2>
            <p>
              Track who joined, what they proved, what content they uploaded,
              which cities or roles are moving, what rewards were earned, and
              where conversion is happening.
            </p>
          </div>
          <div className="operator-grid">
            {operatorSignals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
        </section>
        <section className="section white-label">
          <p className="section-kicker">White-label ready</p>
          <h2>One framework. Many brand WRLDs.</h2>
          <p>
            WRLDs can be configured for different brands, artists, venues,
            events, and communities with custom branding, ranks, proof types,
            rewards, modules, and domains.
          </p>
        </section>
        <SiteCta title="Build the place your audience returns to." />
      </main>
      <Footer />
    </>
  );
}
