"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, SITE } from "@/data/site";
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

  // desktop: one compact menu button that opens a mega panel on hover or click
  const [mega, setMega] = useState(false);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openMega = () => {
    if (closeT.current) clearTimeout(closeT.current);
    setMega(true);
  };
  const closeMega = () => {
    if (closeT.current) clearTimeout(closeT.current);
    closeT.current = setTimeout(() => setMega(false), 140);
  };
  useEffect(() => setMega(false), [path]);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);
  const current = NAV.find((n) => isActive(n.href))?.label ?? "Menu";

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
        <div className="nav-desk">
          <div className={`nav-mega-wrap${mega ? " open" : ""}`} onMouseEnter={openMega} onMouseLeave={closeMega}>
            <button className="nav-pill nav-menu" aria-expanded={mega} aria-controls="nav-mega" aria-label="Open site menu" onClick={() => setMega((v) => !v)}>
              <span className="nm-cur">{current}</span>
              <span className="nm-lbl">Menu</span>
              <span className="nm-burger" aria-hidden="true"><i /><i /></span>
            </button>
            <div id="nav-mega" className="mega" aria-hidden={!mega}>
              <nav className="mega-grid" aria-label="Main">
                {NAV.map((n, i) => (
                  <Link key={n.href} href={n.href} className={`mega-link${isActive(n.href) ? " active" : ""}`} tabIndex={mega ? 0 : -1} style={{ transitionDelay: mega ? `${30 + i * 22}ms` : "0ms" }}>
                    <em>{String(i + 1).padStart(2, "0")}</em>
                    <span className="ml-t">{n.label}<small>{n.desc}</small></span>
                    <Icon name="arrowUpRight" />
                  </Link>
                ))}
              </nav>
              <div className="mega-foot">
                <ThemeSwitcher />
                <div className="mega-soc">
                  <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" tabIndex={mega ? 0 : -1}><Icon name="github" /></a>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" tabIndex={mega ? 0 : -1}><Icon name="linkedin" /></a>
                  <a href={`mailto:${SITE.email}`} aria-label="Email" tabIndex={mega ? 0 : -1}><Icon name="mail" /></a>
                </div>
              </div>
            </div>
          </div>
          <Link className="nav-cta" href="/contact">
            Let&apos;s talk <Icon name="arrowUpRight" />
          </Link>
        </div>
        <div className="nav-social">
          <a className="nso" href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
          <a className="nso" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a className="nso" href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
        </div>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open}>
        {NAV.map((n, i) => (
          <Link key={n.href} href={n.href} className={`mm-link${isActive(n.href) ? " active" : ""}`} style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <span>{n.label}</span>
            <Icon name="arrowRight" />
          </Link>
        ))}
        <div className="mm-foot">
          <Link className="btn btn-primary mm-cta" href="/contact" tabIndex={open ? 0 : -1}>Let&apos;s talk <Icon name="arrowUpRight" /></Link>
          <ThemeSwitcher />
        </div>
      </div>
      {open && <button className="nav-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </header>
  );
}
