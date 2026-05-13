import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link className="brand" href="/" aria-label="WRLD Engine home">
          <Image
            className="footer-logo"
            src="/wrld-engine-logo-wordmark.png"
            alt={siteConfig.name}
            width={184}
            height={52}
          />
        </Link>
        <p>Build a WRLD people can enter.</p>
        <p>Flagship WRLD: SOIRÉ World</p>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/platform">Platform</Link>
        <Link href="/use-cases">Use cases</Link>
        <Link href="/soire">SOIRÉ Case Study</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/request">Request</Link>
        <a href={siteConfig.soireWorldUrl} target="_blank" rel="noreferrer">
          SOIRÉ World
        </a>
      </nav>
      <div className="footer-contact">
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        <a href={siteConfig.social.instagram || "/request"}>Instagram</a>
        <span>Built by KONSORTIUM</span>
        <span>© {new Date().getFullYear()} WRLD Engine</span>
      </div>
    </footer>
  );
}
