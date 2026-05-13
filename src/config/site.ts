export type PackageKey = "starter" | "activation" | "full";

export const siteConfig = {
  name: "WRLD Engine",
  domain: "wrldengine.com",
  url: "https://wrldengine.com",
  tagline: "Build a WRLD people can enter.",
  contactEmail: "hello@wrldengine.com",
  soireWorldUrl: "https://world.drinksoire.com",
  nav: [
    { label: "Platform", href: "/platform" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "SOIRÉ", href: "/soire" },
    { label: "Pricing", href: "/pricing" },
  ],
  social: {
    instagram: "",
  },
  cta: {
    requestBuild: "/request",
    explorePlatform: "/platform",
    viewSoire: "https://world.drinksoire.com",
  },
  payments: {
    starterDepositUrl: "",
    activationDepositUrl: "",
    fullWrldInquiryUrl: "",
    discoveryCallUrl: "",
  },
  analytics: {
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  packages: [
    {
      key: "starter" as const,
      name: "Starter WRLD",
      audience: "For creators, early brands, and focused campaigns.",
      price: "Starting at $2,500",
      cta: "Request Starter",
      reserveCta: "Reserve Starter Build",
      features: [
        "Branded WRLD landing experience",
        "Core brand configuration",
        "Application / claim flow",
        "Basic user profiles",
        "Proof submission system",
        "Basic admin review",
        "Deployment support",
      ],
    },
    {
      key: "activation" as const,
      name: "Activation WRLD",
      audience: "For brands, venues, product drops, and creator campaigns.",
      price: "Starting at $7,500",
      cta: "Request Activation WRLD",
      reserveCta: "Reserve Activation Build",
      featured: true,
      features: [
        "Everything in Starter",
        "Custom proof types",
        "Media upload flow",
        "Ranks and badges",
        "Rewards/access structure",
        "Campaign/drop page",
        "Enhanced admin dashboard",
        "Basic analytics",
        "Launch support",
      ],
    },
    {
      key: "full" as const,
      name: "Full WRLD",
      audience: "For larger brands, venues, artists, festivals, and communities.",
      price: "Starting at $15,000+",
      cta: "Request Full WRLD",
      reserveCta: "Request Invoice",
      features: [
        "Everything in Activation",
        "Custom modules",
        "Advanced claims",
        "Event/venue/creator workflows",
        "Enhanced reporting",
        "Integrations where feasible",
        "White-label deployment",
        "Priority support",
      ],
    },
  ],
};

export function packageActionUrl(packageKey: PackageKey) {
  const { payments } = siteConfig;

  if (packageKey === "starter" && payments.starterDepositUrl) {
    return payments.starterDepositUrl;
  }

  if (packageKey === "activation" && payments.activationDepositUrl) {
    return payments.activationDepositUrl;
  }

  if (packageKey === "full" && payments.fullWrldInquiryUrl) {
    return payments.fullWrldInquiryUrl;
  }

  return `/request?package=${packageKey}`;
}
