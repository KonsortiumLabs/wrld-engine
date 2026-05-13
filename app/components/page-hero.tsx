import { siteConfig } from "@/src/config/site";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function PageHero({
  eyebrow,
  title,
  copy,
  primaryLabel = "Request a Build",
  primaryHref = "/request",
  secondaryLabel,
  secondaryHref,
}: PageHeroProps) {
  const primaryExternal = primaryHref.startsWith("http");
  const secondaryExternal = secondaryHref?.startsWith("http");

  return (
    <section className="page-hero">
      <div className="page-hero-grid">
        <div>
          <p className="badge">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-copy">{copy}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={primaryHref}
              target={primaryExternal ? "_blank" : undefined}
              rel={primaryExternal ? "noreferrer" : undefined}
            >
              {primaryLabel}
            </a>
            {secondaryLabel && secondaryHref ? (
              <a
                className="button button-secondary"
                href={secondaryHref}
                target={secondaryExternal ? "_blank" : undefined}
                rel={secondaryExternal ? "noreferrer" : undefined}
              >
                {secondaryLabel}
              </a>
            ) : null}
          </div>
        </div>
        <div className="hero-proof-panel">
          <span>Flagship WRLD live</span>
          <strong>SOIRÉ World</strong>
          <p>
            The first deployed proof of the WRLD Engine framework, built for
            profiles, claims, proof, ranks, rewards, and real-world signals.
          </p>
          <a href={siteConfig.soireWorldUrl} target="_blank" rel="noreferrer">
            Open SOIRÉ World
          </a>
        </div>
      </div>
    </section>
  );
}
