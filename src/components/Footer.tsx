import Link from "next/link";
import { NAV, SITE } from "@/data/site";
import { POSTS } from "@/data/posts";
import { Wordmark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";
import { BotCall } from "./BotCall";

const MENUS = [
  { title: "Explore", links: NAV.slice(0, 4) },
  { title: "Work", links: NAV.slice(4) },
];

/** The main action, the menus, then brand, socials and theme, the name in outline and the small print. */
export function Footer() {
  return (
    <footer className="fx">
      <div className="wrap">
        <div className="fx-top">
          <p className="fx-line">
            Need something built?
            <span>Tell me what it should do.</span>
          </p>
          <div className="fx-actions">
            <Link className="btn fx-btn" href="/contact">
              Start a project <Icon name="arrowUpRight" />
            </Link>
            <a className="fx-mail" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>
        <div className="fx-dir">
          {MENUS.map((m) => (
            <nav className="fx-col fx-menu" key={m.title} aria-label={m.title}>
              <h2>{m.title}</h2>
              <ul>
                {m.links.map((n) => (
                  <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <nav className="fx-col fx-posts" aria-label="Latest writing">
            <h2>Latest writing</h2>
            <ul>
              {POSTS.slice(0, 3).map((p) => (
                <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title.split(":")[0]}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="fx-col fx-hello">
            <h2>Say hello</h2>
            <p className="fx-strong">{SITE.shortLocation}</p>
            <p className="fx-world">Working worldwide</p>
            <p className="fx-tel"><a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></p>
            <p className="fx-bot-p"><BotCall /></p>
            <p className="fx-avail">Available for work</p>
          </div>
        </div>
        <div className="fx-base">
          <div className="fx-brand">
            <Link className="logo" href="/" aria-label="Home">
              <Wordmark />
            </Link>
            <div className="fx-soc" role="group" aria-label="Find me online">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
              <a href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
            </div>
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
    </footer>
  );
}
