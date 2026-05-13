import Link from "next/link";
import { siteConfig } from "@/src/config/site";

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="WRLD Engine home">
        <span className="brand-mark">
          <span>W</span>
        </span>
        <span>{siteConfig.name}</span>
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
