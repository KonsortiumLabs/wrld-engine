import { ActionLoop } from "@/app/components/action-loop";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { Hero } from "@/app/components/hero";
import { Pricing } from "@/app/components/pricing";
import { ProductTheater } from "@/app/components/product-theater";
import { SiteCta } from "@/app/components/site-cta";
import { siteConfig } from "@/src/config/site";

const previewUseCases = [
  ["Creator drops", "Collect content, proof, and launch signal from the people moving the campaign."],
  ["Fan communities", "Give supporters a visible identity, status path, and reason to return."],
  ["Venue access", "Power guestlists, VIP requests, attendance proof, and local participation."],
  ["Product launches", "Turn buyers, reviewers, creators, and referrals into measurable momentum."],
  ["Ambassador programs", "Rank, reward, and recognize the people carrying the brand offline."],
  ["Festival activations", "Track creators, sponsors, attendees, media, and post-event proof."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="section thesis">
          <p className="section-kicker">The thesis</p>
          <div className="problem-grid">
            <h2>The next brand site is not a site. It is a system.</h2>
            <div className="prose">
              <p>
                Static pages do not capture participation. DMs disappear.
                Communities scatter. Content gets lost. Momentum becomes
                impossible to measure.
              </p>
              <p>
                WRLD Engine gives brands a living layer where people can join,
                claim a role, submit proof, upload media, earn status, and
                unlock access.
              </p>
              <p className="statement">
                This is not a landing page replacement. It is a participation
                engine.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="section-kicker">Product loop</p>
            <h2>From attention to action.</h2>
            <p>
              Every WRLD is built around action. People do not just follow.
              They show proof, create content, bring others in, and build
              visible status inside the world.
            </p>
          </div>
          <ActionLoop />
        </section>

        <section className="section product-preview">
          <div className="section-heading">
            <p className="section-kicker">Product theater</p>
            <h2>Everything your community does, finally visible.</h2>
            <p>
              Track the people, proof, media, claims, rewards, and activity
              moving your brand forward.
            </p>
          </div>
          <ProductTheater />
        </section>

        <section className="section use-cases-preview">
          <div className="section-heading">
            <p className="section-kicker">Use cases</p>
            <h2>Built for culture that moves offline and online.</h2>
          </div>
          <div className="premium-use-grid">
            {previewUseCases.map(([title, copy], index) => (
              <article className={`premium-use-card tone-${(index % 3) + 1}`} key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <a className="section-link" href="/use-cases">
            Explore all use cases
          </a>
        </section>

        <section className="case-preview">
          <div>
            <p className="section-kicker">Flagship proof</p>
            <h2>First built for SOIRÉ. Built to scale beyond it.</h2>
            <p>
              SOIRÉ World is the first live WRLD, created for an award-winning
              spirits and experiences brand to turn supporters, creators,
              venues, and tastemakers into active participants.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/soire">
                View the Case Study
              </a>
              <a
                className="button button-secondary"
                href={siteConfig.soireWorldUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open SOIRÉ World
              </a>
            </div>
          </div>
          <div className="case-signal-stack">
            <span>Flagship WRLD live</span>
            <span>Awarded spirits brand</span>
            <span>Profiles · Claims · Proof · Rewards</span>
          </div>
        </section>

        <Pricing />
        <SiteCta />
      </main>
      <Footer />
    </>
  );
}
