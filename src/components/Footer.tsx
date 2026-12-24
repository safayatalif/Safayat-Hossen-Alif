import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import { Wordmark } from "./LogoMark";
import { Icon } from "./icons";
import { BotCall } from "./BotCall";

/** Home is the logo and Tech is one tap away in the header, so the footer keeps six links. */
const LINKS = NAV.filter((n) => n.href !== "/" && n.href !== "/tech");

/** The main action, one row of links with the brand and socials, then the small print. */
export function Footer() {
  return (
    <footer className="fx">
      <div className="fx-wrap">
        <div className="fx-top">
          <p className="fx-line">
            Need something built? <span>Tell me what it should do.</span>
          </p>
          <div className="fx-actions">
            <Link className="btn fx-btn" href="/contact">
              Start a project <Icon name="arrowUpRight" />
            </Link>
            <a className="fx-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>
        <div className="fx-row">
          <Link className="logo" href="/" aria-label="Home">
            <Wordmark />
          </Link>
          <nav className="fx-menu" aria-label="Footer">
            <ul className="fx-nav">
              {LINKS.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="fx-soc" role="group" aria-label="Find me online">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
        </div>
        <div className="fx-legal">
          <span>© 2026 {SITE.name}. {SITE.role}, {SITE.shortLocation}.</span>
          <BotCall />
        </div>
      </div>
    </footer>
  );
}
