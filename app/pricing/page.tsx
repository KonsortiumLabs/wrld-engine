import type { Metadata } from "next";
import { Faq } from "@/app/components/faq";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { PageHero } from "@/app/components/page-hero";
import { Pricing } from "@/app/components/pricing";
import { Purchase } from "@/app/components/purchase";
import { SiteCta } from "@/app/components/site-cta";

export const metadata: Metadata = {
  title: "Pricing | WRLD Engine",
  description:
    "Launch a premium white-label WRLD using the WRLD Engine framework. Starter, Activation, and Custom WRLD builds available.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Pricing / build"
          title="Launch your WRLD."
          copy="Start with the system you need now. Add modules as your audience, campaign, or community grows."
          primaryLabel="Request a Build"
          primaryHref="/request"
        />
        <Pricing />
        <Purchase />
        <Faq />
        <SiteCta title="Launch a WRLD without building from zero." />
      </main>
      <Footer />
    </>
  );
}
