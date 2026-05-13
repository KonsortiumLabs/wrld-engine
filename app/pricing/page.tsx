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
    "Launch a premium white-label WRLD using the WRLD Engine framework. Starter, Activation, and Full WRLD builds available.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Pricing / build"
          title="Launch your WRLD."
          copy="Early WRLDs are built as premium white-label deployments using the WRLD Engine framework. Choose a starting point, then shape the system around your campaign, community, or brand."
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
