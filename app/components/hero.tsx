import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Image
        priority
        src="/wrld-engine-hero.png"
        alt="Abstract WRLD Engine interface for interactive brand communities"
        fill
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <Image
          className="hero-icon"
          src="/wrld-engine-logo-lockup.png"
          alt=""
          width={132}
          height={132}
          aria-hidden="true"
        />
        <p className="badge">Flagship WRLD: SOIRÉ World is live.</p>
        <h1 id="hero-title">Build a WRLD people can enter.</h1>
        <p className="hero-copy">
          WRLD Engine turns audiences into active participants through profiles,
          claims, proof, media, ranks, rewards, and access. Built for brands,
          artists, venues, events, and communities that need more than
          attention.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="/request">
            Request a Build
          </a>
          <a className="button button-secondary" href="/platform">
            Explore the Platform
          </a>
          <a
            className="text-link"
            href={siteConfig.soireWorldUrl}
            target="_blank"
            rel="noreferrer"
          >
            View SOIRÉ World
          </a>
        </div>
      </div>
      <div className="hero-bottom" aria-label="Platform highlights">
        <span>Profiles</span>
        <span>Proof</span>
        <span>Ranks</span>
        <span>Rewards</span>
        <span>Media</span>
        <span>Access</span>
      </div>
    </section>
  );
}
