import { packageActionUrl, siteConfig } from "@/src/config/site";

export function Pricing() {
  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading">
        <p className="section-kicker">Packages</p>
        <h2 id="pricing-title">Launch your WRLD.</h2>
        <p>
          Early WRLDs are built as premium white-label deployments using the
          WRLD Engine framework. Choose a starting point, then shape the system
          around your campaign, community, or brand.
        </p>
      </div>
      <div className="pricing-grid">
        {siteConfig.packages.map((pkg) => (
          <article
            className={`pricing-card ${pkg.featured ? "featured" : ""}`}
            key={pkg.key}
          >
            {pkg.featured ? <div className="pill">Most requested</div> : null}
            <h3>{pkg.name}</h3>
            <p className="package-audience">{pkg.audience}</p>
            <p className="price">{pkg.price}</p>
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
        Ongoing hosting, maintenance, updates, and light support available from
        $250-$1,000/month depending on scope.
      </p>
    </section>
  );
}
