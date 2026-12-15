"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";
import { Wordmark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";

/** Floating header: separate rounded pills instead of a full-width bar. */
export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
      <div className="nav-in">
        <button
          className="nav-round navtoggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
        <Link className="nav-pill logo" href="/" aria-label="Safayat Hossen Alif, home">
          <Wordmark />
        </Link>
        <nav className="nav-pill nav-links" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} className={isActive(n.href) ? "active" : ""} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeSwitcher />
          <Link className="nav-cta" href="/contact">
            Let&apos;s talk <Icon name="arrowUpRight" />
          </Link>
        </div>
        <Link className="nav-round nav-mail" href="/contact" aria-label="Contact">
          <Icon name="mail" />
        </Link>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open}>
        {NAV.map((n, i) => (
          <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : ""} style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {n.label} <Icon name="arrowRight" />
          </Link>
        ))}
        <div className="mm-themes"><span>Theme</span><ThemeSwitcher /></div>
      </div>
      {open && <button className="nav-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </header>
  );
}
