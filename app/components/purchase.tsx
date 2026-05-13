import { packageActionUrl, siteConfig } from "@/src/config/site";

export function Purchase() {
  const discoveryUrl = siteConfig.payments.discoveryCallUrl || "/request";

  return (
    <section className="purchase-band" aria-labelledby="purchase-title">
      <div>
        <p className="section-kicker">Reserve a build</p>
        <h2 id="purchase-title">Discovery first. Reserve when the fit is clear.</h2>
        <p>
          Reserve links can be activated after discovery. For now, submit a
          build request and we&apos;ll follow up with next steps.
        </p>
      </div>
      <div className="purchase-actions">
        <a href={packageActionUrl("starter")}>Reserve Starter Build</a>
        <a href={packageActionUrl("activation")}>Reserve Activation Build</a>
        <a href={discoveryUrl}>Book Discovery Call</a>
        <a href={packageActionUrl("custom")}>Request Invoice</a>
      </div>
    </section>
  );
}
