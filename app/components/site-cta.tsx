import Image from "next/image";
import { siteConfig } from "@/src/config/site";

type SiteCtaProps = {
  title?: string;
  copy?: string;
};

export function SiteCta({
  title = "Your audience is already watching. Give them somewhere to go.",
  copy = "Launch a WRLD for your brand, campaign, community, venue, or cultural movement.",
}: SiteCtaProps) {
  return (
    <section className="final-cta">
      <Image
        className="cta-icon"
        src="/wrld-engine-logo-lockup.png"
        alt=""
        width={96}
        height={96}
        aria-hidden="true"
      />
      <p className="section-kicker">Build the next layer</p>
      <h2>{title}</h2>
      <p>{copy}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="/request">
          Request a Build
        </a>
        <a className="button button-secondary" href="/platform">
          Explore the Platform
        </a>
        <a
          className="text-link"
          href={siteConfig.soireWorldUrl}
          target="_blank"
          rel="noreferrer"
        >
          View SOIRÉ World
        </a>
      </div>
    </section>
  );
}
