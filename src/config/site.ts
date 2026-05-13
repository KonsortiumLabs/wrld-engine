export type PackageKey = "starter" | "activation" | "custom";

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
    customWrldInquiryUrl: "",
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
      audience:
        "For creators, early brands, and focused campaigns testing a participation layer.",
      setupPrice: "$2,500 setup",
      monthlyPrice: "$250/mo support + hosting",
      annualPrice: "$2,000/year support",
      annualNote: "2 months free",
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
      audience:
        "For brands, venues, product drops, nightlife activations, and creator campaigns.",
      setupPrice: "$7,500 setup",
      monthlyPrice: "$500/mo support + hosting",
      annualPrice: "$5,000/year support",
      annualNote: "2 months free",
      cta: "Request Activation",
      reserveCta: "Reserve Activation Build",
      featured: true,
      badge: "Most Chosen",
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
      key: "custom" as const,
      name: "Custom WRLD",
      audience:
        "For larger brands, artists, festivals, hospitality groups, and communities with bespoke needs.",
      setupPrice: "Starting at $15,000 setup",
      monthlyPrice: "Starting at $1,000/mo support + hosting",
      annualPrice: "From $10,000/year support",
      annualNote: "2 months free",
      cta: "Request Custom WRLD",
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
  addOns: [
    ["Additional integration", "from $500"],
    ["Priority support", "$300/mo"],
    ["Extra campaign / drop page", "$750"],
    ["Additional admin seat", "$50/mo"],
    ["Custom report export", "$500"],
    ["Advanced analytics setup", "from $1,000"],
    ["Custom reward/redemption flow", "from $1,500"],
    ["White-label domain setup", "included in Activation+, or $300 for Starter"],
    ["Premium art direction pass", "from $1,500"],
    ["Launch strategy session", "$500"],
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

  if (packageKey === "custom" && payments.customWrldInquiryUrl) {
    return payments.customWrldInquiryUrl;
  }

  return `/request?package=${packageKey}`;
}
