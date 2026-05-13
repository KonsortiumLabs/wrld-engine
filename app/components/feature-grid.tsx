const features = [
  ["Profiles", "Give every participant a visible identity inside your WRLD."],
  ["Claims", "Let people claim cities, campuses, clubs, roles, teams, or communities."],
  ["Proof", "Collect real proof of action, attendance, purchases, referrals, content, and support."],
  ["Media", "Capture photos, videos, links, and UGC in one reviewable system."],
  ["Ranks", "Turn participation into status with custom rank systems."],
  ["Badges", "Award achievements tied to proof, campaigns, milestones, or manual review."],
  ["Rewards", "Unlock perks, access, drops, invites, products, or opportunities."],
  ["Admin", "Review users, approve proof, manage badges, track activity, and measure momentum."],
  ["Metrics", "Track signups, proof submissions, creators, cities, roles, content, and campaign performance."],
];

export function FeatureGrid() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="section-heading">
        <p className="section-kicker">Platform features</p>
        <h2 id="features-title">Collect proof, media, and momentum.</h2>
      </div>
      <div className="feature-grid">
        {features.map(([title, copy], index) => (
          <article className="feature-card" key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
