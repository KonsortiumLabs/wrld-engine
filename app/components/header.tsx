import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="WRLD Engine home">
        <Image
          className="brand-logo"
          src="/wrld-engine-logo-wordmark.png"
          alt={siteConfig.name}
          width={164}
          height={46}
          priority
        />
      </Link>
      <nav aria-label="Primary navigation">
        {siteConfig.nav.map(({ label, href }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <Link className="nav-cta" href="/request">
          Request
        </Link>
      </nav>
    </header>
  );
}
