import Link from "next/link";
import { SITE } from "@/data/site";
import { LogoMark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-col">
            <Link className="logo" href="/">
              <LogoMark />
              <span className="wm">
                Safayat Hossen Alif<b>.</b>
              </span>
            </Link>
            <p className="footer-bio">{SITE.bio}</p>
          </div>
          <div className="footer-col">
            <h5>Pages</h5>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
          </div>
          <div className="footer-col">
            <h5>More</h5>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <div className="footer-col">
            <h5>Contact</h5>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
            <Link href="/contact">{SITE.shortLocation}</Link>
          </div>
        </div>
        <div className="footer-themes">
          <span className="lbl">Theme</span>
          <ThemeSwitcher />
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 {SITE.name}. All rights reserved.</div>
          <div className="socials">
            <a className="icon-btn" href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a className="icon-btn" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a className="icon-btn" href={`mailto:${SITE.email}`} aria-label="Email">
              <Icon name="mail" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
