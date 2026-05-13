import Image from "next/image";

const metrics = [
  ["Participants", "2,418"],
  ["Proofs submitted", "846"],
  ["Media uploaded", "1,203"],
  ["Ranks awarded", "312"],
];

const activity = [
  ["Creator proof", "Approved"],
  ["Venue claim", "Review"],
  ["UGC upload", "Rights accepted"],
  ["VIP invite", "Unlocked"],
];

export function ProductTheater() {
  return (
    <div className="product-theater" aria-label="WRLD Engine product previews">
      <Image
        className="theater-icon"
        src="/wrld-engine-logo-lockup.png"
        alt=""
        width={118}
        height={118}
        aria-hidden="true"
      />
      <div className="mockup dashboard">
        <div className="mockup-top">
          <span>WRLD Dashboard</span>
          <strong>Live Pulse</strong>
        </div>
        <div className="metric-grid">
          {metrics.map(([label, value]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="city-row">
          <span>Top cities</span>
          <b>NYC</b>
          <b>ATL</b>
          <b>LA</b>
          <b>MIA</b>
        </div>
      </div>

      <div className="mockup profile">
        <div className="avatar">AK</div>
        <div>
          <span className="micro">Tastemaker profile</span>
          <h3>Ari King</h3>
          <p>Gold Rank · Brooklyn · Creator</p>
          <div className="badge-row">
            <span>Launch Crew</span>
            <span>Venue Proof</span>
            <span>UGC</span>
          </div>
        </div>
      </div>

      <div className="mockup proof">
        <div className="media-tile" />
        <div>
          <span className="micro">Proof review</span>
          <h3>Event presence</h3>
          <p>Photo submitted · usage rights accepted</p>
          <div className="review-actions">
            <span>Approve</span>
            <span>Reject</span>
          </div>
        </div>
      </div>

      <div className="mockup atlas">
        <span className="micro">Claim atlas</span>
        <div className="atlas-map">
          <i />
          <i />
          <i />
          <i />
        </div>
        <p>24 active city, campus, and club claims</p>
      </div>

      <div className="mockup rewards">
        <span className="micro">Access unlocked</span>
        <h3>Private tasting invite</h3>
        <p>Drops, event perks, creator calls, and product access.</p>
      </div>

      <div className="activity-rail">
        {activity.map(([label, status]) => (
          <div key={label}>
            <span>{label}</span>
            <b>{status}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
