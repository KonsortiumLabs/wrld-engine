import type { Metadata } from "next";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { PageHero } from "@/app/components/page-hero";
import { SiteCta } from "@/app/components/site-cta";

export const metadata: Metadata = {
  title: "Use Cases | WRLD Engine",
  description:
    "WRLD Engine powers interactive WRLDs for brands, artists, venues, events, creator communities, product launches, and ambassador programs.",
};

const cases = [
  {
    title: "For Brands",
    copy: "Launch product drops, collect UGC, reward early supporters, and measure real participation.",
    why: "Make every post, purchase, referral, event, and moment measurable.",
    modules: ["Drops", "Proof", "Rewards", "Metrics"],
  },
  {
    title: "For Artists",
    copy: "Give fans profiles, missions, badges, access, and a reason to return between releases.",
    why: "Turn support into visible status and repeat behavior.",
    modules: ["Profiles", "Badges", "Fan roles", "Access"],
  },
  {
    title: "For Venues",
    copy: "Power guestlists, VIP requests, proof of attendance, creator nights, and local rankings.",
    why: "See who is actually showing up and moving the room.",
    modules: ["Guestlists", "Claims", "Proof", "Local ranks"],
  },
  {
    title: "For Events/Festivals",
    copy: "Turn attendees, creators, sponsors, and activations into measurable participation.",
    why: "Capture momentum before, during, and after the event.",
    modules: ["Creators", "Sponsors", "Media", "Activations"],
  },
  {
    title: "For Creator Communities",
    copy: "Rank members, collect proof, manage campaigns, and reward contribution.",
    why: "Move from passive audience to visible member economy.",
    modules: ["Ranks", "Missions", "Proof", "Rewards"],
  },
  {
    title: "For Product Launches",
    copy: "Turn buyers, reviewers, creators, and referrers into visible launch momentum.",
    why: "Collect proof of purchase, content, referrals, and early support.",
    modules: ["Buyers", "Reviews", "Referrals", "Drops"],
  },
  {
    title: "For Ambassador Programs",
    copy: "Track contribution, proof, city activity, and earned status without chasing spreadsheets.",
    why: "Rank and reward the people moving your world.",
    modules: ["Ambassadors", "Cities", "Leaderboards", "Proof"],
  },
  {
    title: "For Community Campaigns",
    copy: "Give distributed communities a branded participation layer without heavy jargon.",
    why: "Turn scattered energy into visible participation.",
    modules: ["Claims", "Roles", "Badges", "Access"],
  },
];

export default function UseCasesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Use cases"
          title="One engine. Different WRLDs."
          copy="Brands, artists, venues, festivals, creators, and cultural operators can use the same participation layer in different ways."
          secondaryLabel="Explore Platform"
          secondaryHref="/platform"
        />
        <section className="section case-list">
          {cases.map((item, index) => (
            <article className="case-row" key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.copy}</p>
              </div>
              <div>
                <p>{item.why}</p>
                <div className="module-tags">
                  {item.modules.map((module) => (
                    <span key={module}>{module}</span>
                  ))}
                </div>
                <a href="/request">Request this WRLD</a>
              </div>
            </article>
          ))}
        </section>
        <SiteCta />
      </main>
      <Footer />
    </>
  );
}
