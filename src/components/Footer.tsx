import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import { POSTS } from "@/data/posts";
import { Wordmark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";
import { BotCall } from "./BotCall";

const EXPLORE = NAV.slice(0, 4);
const WORK = NAV.slice(4);

/** Open footer with no panel: a two-tone line with the main action, a tidy link directory, then brand, socials, theme and the small print. */
export function Footer() {
  const latest = POSTS.slice(0, 3);
  return (
    <footer className="fx">
      <div className="fx-panel">
        <div className="fx-wrap">
          <div className="fx-top">
            <p className="fx-line">
              Software that ships.
              <span>Built to be used every day.</span>
            </p>
            <div className="fx-actions">
              <Link className="btn fx-btn" href="/contact">
                Start a project <Icon name="arrowUpRight" />
              </Link>
              <a className="fx-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </div>
        </div>
        <div className="fx-rule" />
        <div className="fx-wrap">
          <div className="fx-dir">
            <nav className="fx-col" aria-label="Explore">
              <h2>Explore</h2>
              <ul>
                {EXPLORE.map((n) => (
                  <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav className="fx-col" aria-label="Work">
              <h2>Work</h2>
              <ul>
                {WORK.map((n) => (
                  <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav className="fx-col" aria-label="Latest writing">
              <h2>Latest writing</h2>
              <ul>
                {latest.map((p) => (
                  <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title.split(":")[0]}</Link></li>
                ))}
              </ul>
            </nav>
            <div className="fx-col">
              <h2>Say hello</h2>
              <p className="fx-strong">{SITE.shortLocation}</p>
              <p>Working worldwide</p>
              <p><a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></p>
              <p><BotCall /></p>
              <p className="fx-avail"><span className="livedot" /> Available for new work</p>
            </div>
          </div>
          <div className="fx-base">
            <div className="fx-brand">
              <Link className="logo" href="/" aria-label="Home">
                <Wordmark />
              </Link>
              <nav className="fx-soc" aria-label="Find me online">
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
                <a href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
              </nav>
            </div>
            <div className="fx-theme">
              <span>Theme</span>
              <ThemeSwitcher />
            </div>
          </div>
          <p className="fx-giant" aria-hidden="true">Safayat Hossen Alif</p>
          <div className="fx-legal">
            <span>© 2026 {SITE.name}. {SITE.role}.</span>
            <span>Built with Next.js and deployed on Vercel.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
