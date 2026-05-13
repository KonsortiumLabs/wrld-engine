const useCases = [
  ["Creator Campaigns", "Launch drops, collect content, and track proof."],
  ["Ambassador Programs", "Turn supporters into visible, ranked participants."],
  ["Venue + Nightlife Access", "Power guestlists, VIP requests, proof of attendance, and local activation."],
  ["Product Launches", "Reward early buyers, reviewers, creators, and community supporters."],
  ["Artist + Fan WRLDs", "Give fans profiles, roles, badges, content missions, and access."],
  ["Festival + Event WRLDs", "Track attendees, creators, sponsors, activations, and post-event proof."],
  ["Brand Communities", "Replace passive followers with visible members and measurable participation."],
];

export function UseCases() {
  return (
    <section className="section use-cases" id="use-cases" aria-labelledby="use-title">
      <div className="section-heading">
        <p className="section-kicker">Use cases</p>
        <h2 id="use-title">Built for cultural participation.</h2>
      </div>
      <div className="use-grid">
        {useCases.map(([title, copy]) => (
          <article className="use-card" key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
