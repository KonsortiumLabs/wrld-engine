const actions = [
  "join",
  "claim a role",
  "submit proof",
  "upload content",
  "earn status",
  "unlock access",
  "show up by city, campus, club, or community",
  "become part of the brand's story",
];

export function WhatIsWrld() {
  return (
    <section className="wrld-section" id="platform" aria-labelledby="wrld-title">
      <div className="wrld-panel">
        <p className="section-kicker">What is a WRLD?</p>
        <h2 id="wrld-title">A WRLD is your brand&apos;s participation layer.</h2>
        <p>
          It is the digital world people can enter when they want to move from
          audience to participant.
        </p>
        <div className="action-cloud">
          {actions.map((action) => (
            <span key={action}>{action}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
