import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@/app/components/analytics";
import { siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "WRLD Engine | Build a WRLD People Can Enter",
  description:
    "WRLD Engine powers interactive brand WRLDs for brands, artists, venues, events, creators, and communities through profiles, proof, rewards, rankings, media, access, and real-world participation.",
  keywords: [
    "WRLD Engine",
    "brand worlds",
    "interactive brand worlds",
    "community platform",
    "creator engagement platform",
    "ambassador platform",
    "brand activation software",
    "white-label community platform",
    "event activation software",
    "creator campaign platform",
    "proof submissions",
    "rewards platform",
    "SOIRÉ World",
  ],
  openGraph: {
    title: "WRLD Engine | Build a WRLD People Can Enter",
    description:
      "Launch interactive brand WRLDs powered by profiles, proof, rewards, rankings, media, access, and real-world participation.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: "/wrld-engine-hero.png",
        width: 1672,
        height: 941,
        alt: "WRLD Engine digital participation layer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WRLD Engine | Build a WRLD People Can Enter",
    description:
      "Cultural infrastructure for interactive brand WRLDs.",
    images: ["/wrld-engine-hero.png"],
  },
  icons: {
    icon: "/wrld-engine-logo-lockup.png",
    apple: "/wrld-engine-logo-lockup.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
