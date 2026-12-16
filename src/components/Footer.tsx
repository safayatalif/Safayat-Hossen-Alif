import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import { Wordmark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";

/** Open footer on the page background: brand with icon links, pages, contact; centred on phones. Then one thin bar and the moving name. */
export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-open">
          <div className="ft-brand">
            <Link className="logo" href="/" aria-label="Home">
              <Wordmark />
            </Link>
            <p>{SITE.role} · {SITE.shortLocation}</p>
            <span className="ft-avail"><span className="livedot" /> Available for new work</span>
            <div className="ft-icons" aria-label="Find me online">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
              <a href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
            </div>
          </div>
          <div className="ft-col">
            <h5>Pages</h5>
            <nav className="ft-links" aria-label="Footer">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>{n.label}</Link>
              ))}
            </nav>
          </div>
          <div className="ft-col">
            <h5>Say hello</h5>
            <div className="ft-contact">
              <a href={`mailto:${SITE.email}`}><Icon name="mail" /> {SITE.email}</a>
              <a href={`tel:${SITE.phoneHref}`}><Icon name="phone" /> {SITE.phone}</a>
            </div>
          </div>
        </div>
        <div className="ft-bar">
          <span>© 2026 {SITE.name}</span>
          <ThemeSwitcher />
          <span className="ft-made">Built with Next.js · deployed with care</span>
        </div>
      </div>
      <div className="ft-giant" aria-hidden="true">
        <div className="ft-giant-track">
          <span>SAFAYAT HOSSEN ALIF ✦ BUILDS SOFTWARE ✦ </span>
          <span>SAFAYAT HOSSEN ALIF ✦ BUILDS SOFTWARE ✦ </span>
        </div>
      </div>
    </footer>
  );
}
