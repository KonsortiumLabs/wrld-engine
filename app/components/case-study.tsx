import { siteConfig } from "@/src/config/site";

const stats = [
  "Live flagship WRLD",
  "Built for an awarded spirits brand",
  "Profiles, claims, proof, ranks, and rewards",
  "Designed for UGC, ambassadors, activations, and real-world participation",
];

export function CaseStudy() {
  return (
    <section className="case-study" id="soire" aria-labelledby="case-title">
      <div className="case-inner">
        <div>
          <p className="section-kicker">Flagship case study</p>
          <h2 id="case-title">First built for SOIRÉ. Now built for the culture.</h2>
          <p>
            SOIRÉ World is the first live WRLD powered by the WRLD Engine
            framework, created for an award-winning spirits and experiences
            brand to turn supporters, creators, venue partners, and tastemakers
            into an active participation layer.
          </p>
          <p>
            It gives SOIRÉ a place to collect applications, claims, proof,
            content, media, rewards, ranks, and community signals beyond
            ordinary social media.
          </p>
          <a
            className="button button-primary"
            href={siteConfig.soireWorldUrl}
            target="_blank"
            rel="noreferrer"
          >
            View SOIRÉ World
          </a>
        </div>
        <div className="stat-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat}>
              {stat}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
