"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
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

  // sliding indicator behind the active (or hovered) link
  const linksRef = useRef<HTMLElement>(null);
  const moveTo = useCallback((el: Element | null | undefined) => {
    const box = linksRef.current;
    if (!box) return;
    if (!el) return box.style.setProperty("--iw", "0px");
    const a = el as HTMLElement;
    box.style.setProperty("--ix", `${a.offsetLeft}px`);
    box.style.setProperty("--iw", `${a.offsetWidth}px`);
  }, []);
  const toActive = useCallback(() => moveTo(linksRef.current?.querySelector("a.active")), [moveTo]);
  useEffect(() => {
    toActive();
    const t = setTimeout(toActive, 300); // after web fonts settle
    window.addEventListener("resize", toActive);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", toActive);
    };
  }, [path, toActive]);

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
        <nav className="nav-pill nav-links" aria-label="Main" ref={linksRef} onMouseLeave={toActive}>
          <span className="nav-ind" aria-hidden="true" />
          {NAV.map((n) => (
            <Link key={n.href} className={isActive(n.href) ? "active" : ""} href={n.href} onMouseEnter={(e) => moveTo(e.currentTarget)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeSwitcher />
          <div className="nav-pill nav-soc">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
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
