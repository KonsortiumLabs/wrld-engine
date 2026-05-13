import type { Metadata } from "next";
import { Footer } from "@/app/components/footer";
import { Header } from "@/app/components/header";
import { InquiryForm } from "@/app/components/inquiry-form";

export const metadata: Metadata = {
  title: "Request a Build | WRLD Engine",
  description:
    "Request a WRLD Engine build for your brand, campaign, venue, artist project, community, or cultural movement.",
};

type RequestPageProps = {
  searchParams?: Promise<{
    package?: string;
    submitted?: string;
  }>;
};

function selectedPackage(packageKey?: string) {
  if (packageKey === "starter") return "Starter WRLD";
  if (packageKey === "activation") return "Activation WRLD";
  if (packageKey === "custom" || packageKey === "full") return "Custom WRLD";
  return "Not sure yet";
}

export default async function RequestPage({ searchParams }: RequestPageProps) {
  const params = await searchParams;

  return (
    <>
      <Header />
      <main>
        <section className="request-hero">
          <p className="badge">Request access</p>
          <h1>Tell us what your WRLD needs to do.</h1>
          <p className="hero-copy">
            Share the brand, audience, timeline, and shape of the experience.
            We review each request for fit before opening a build.
          </p>
        </section>
        <InquiryForm
          initialPackage={selectedPackage(params?.package)}
          submitted={params?.submitted === "1"}
        />
      </main>
      <Footer />
    </>
  );
}
