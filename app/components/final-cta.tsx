import { siteConfig } from "@/src/config/site";

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-title">
      <p className="section-kicker">Build the next layer</p>
      <h2 id="final-title">
        Your audience is already watching. Give them somewhere to go.
      </h2>
      <p>
        Launch a WRLD for your brand, campaign, community, venue, or cultural
        movement.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="/request">
          Request a Build
        </a>
        <a
          className="button button-secondary"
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
