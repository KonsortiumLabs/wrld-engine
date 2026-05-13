const faqs = [
  [
    "Is WRLD Engine a SaaS platform or custom build service?",
    "Early WRLDs are launched as custom white-label builds using the WRLD Engine framework. As the platform matures, more self-serve tools may be introduced.",
  ],
  [
    "How fast can a WRLD launch?",
    "Starter WRLDs can often be prepared quickly depending on assets, scope, and required features. More custom builds require more time.",
  ],
  [
    "Can this be used for creators or artists?",
    "Yes. Artists and creators can use WRLD Engine for fan participation, content missions, access, drops, and community identity.",
  ],
  [
    "Can this be used for venues or events?",
    "Yes. WRLDs can support guestlists, VIP requests, event proof, creator campaigns, sponsor activations, and post-event content.",
  ],
  [
    "Can we use our own domain?",
    "Yes. WRLDs can be deployed to a client domain or subdomain.",
  ],
  [
    "Does WRLD Engine handle payments?",
    "Payment flows can be added depending on the build. Initial versions can support deposits, invoices, or external payment links.",
  ],
  [
    "Is this the same as SOIRÉ World?",
    "SOIRÉ World is the flagship example of what WRLD Engine can power.",
  ],
  [
    "Do you build the whole thing for us?",
    "Yes. Early partner builds are handled as done-for-you WRLD deployments.",
  ],
];

export function Faq() {
  return (
    <section className="section faq" aria-labelledby="faq-title">
      <div className="section-heading">
        <p className="section-kicker">FAQ</p>
        <h2 id="faq-title">Clear answers before the first build.</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
