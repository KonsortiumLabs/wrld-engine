import type { Metadata } from "next";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { PageHero } from "@/app/components/page-hero";
import { SiteCta } from "@/app/components/site-cta";
import { siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "SOIRÉ World Case Study | WRLD Engine",
  description:
    "SOIRÉ World is the first live WRLD powered by WRLD Engine, built for profiles, claims, proof, media, ranks, rewards, and real-world participation.",
};

const modules = [
  "Applications",
  "User profiles",
  "City/campus/club claims",
  "Proof submissions",
  "Media collection",
  "Ranks",
  "Badges",
  "Rewards",
  "Admin review",
  "Participation metrics",
];

const values = [
  "Supporters into participants",
  "Creators into contributors",
  "Content into proof",
  "City interest into claims",
  "Brand energy into measurable signals",
];

const stats = [
  "Live WRLD",
  "Awarded spirits brand",
  "Built for UGC and activations",
  "Profiles, claims, proof, ranks, rewards",
  "Designed for creator and venue participation",
];

export default function SoirePage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Flagship case study"
          title="SOIRÉ World is the first live WRLD."
          copy="Built for SOIRÉ, an award-winning spirits and experiences brand, the flagship WRLD turns supporters, creators, venue partners, and tastemakers into an active participation layer."
          primaryLabel="Open SOIRÉ World"
          primaryHref={siteConfig.soireWorldUrl}
          secondaryLabel="Request a Build"
          secondaryHref="/request"
        />
        <section className="case-study-deep">
          <article>
            <p className="section-kicker">The need</p>
            <h2>SOIRÉ needed more than a website or social profile.</h2>
            <p>
              It needed a place to collect energy, proof, content,
              applications, and participation around the brand.
            </p>
          </article>
          <article>
            <p className="section-kicker">The build</p>
            <h2>WRLD Engine powers the participation layer.</h2>
            <div className="module-tags large">
              {modules.map((module) => (
                <span key={module}>{module}</span>
              ))}
            </div>
          </article>
          <article>
            <p className="section-kicker">The value</p>
            <h2>Brand energy becomes signal.</h2>
            <ul>
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </article>
        </section>
        <section className="section">
          <div className="section-heading">
            <p className="section-kicker">Live flagship</p>
            <h2>Built first for SOIRÉ. Available as WRLD Engine.</h2>
          </div>
          <div className="stat-grid flagship-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat}>
                {stat}
              </div>
            ))}
          </div>
        </section>
        <SiteCta title="Build a WRLD for your brand." />
      </main>
      <Footer />
    </>
  );
}
