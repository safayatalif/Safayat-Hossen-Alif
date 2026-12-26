"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { NAV, SITE } from "@/data/site";
import { Wordmark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";

/** Floating header: separate rounded pills instead of a full-width bar. Phones get the same pills and the same menu panel; what does not fit the bar moves to the foot of the panel. */
export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // one menu button for every screen: a mouse opens the panel on hover, a tap or a key press toggles it
  const [mega, setMega] = useState(false);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveredAt = useRef(0);
  const openMega = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeT.current) clearTimeout(closeT.current);
    if (!mega) hoveredAt.current = Date.now();
    setMega(true);
  };
  const closeMega = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeT.current) clearTimeout(closeT.current);
    closeT.current = setTimeout(() => setMega(false), 140);
  };
  // a click that lands just after the hover opened the panel keeps it open. The time decides and not `mega`:
  // a quick click comes before the hover has been drawn, and `mega` would still say closed
  const toggleMega = () => {
    if (Date.now() - hoveredAt.current < 1000) setMega(true);
    else setMega((v) => !v);
  };
  useEffect(() => setMega(false), [path]);
  // a tap from before the scripts were ready was noted by the small script in the layout: open the panel now
  useEffect(() => {
    const w = window as Window & { __menuTap?: number | null };
    if (w.__menuTap) {
      hoveredAt.current = Date.now();
      setMega(true);
    }
    w.__menuTap = null;
  }, []);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);
  const current = NAV.find((n) => isActive(n.href))?.label ?? (path === "/privacy" ? "Privacy" : null);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-in">
        <Link className="nav-pill logo" href="/" aria-label="Safayat Hossen Alif, home">
          <Wordmark />
        </Link>
        <div className="nav-desk">
          <Socials />
          <div className="nav-pill nav-btheme">
            <ThemeSwitcher />
          </div>
          <div className={`nav-mega-wrap${mega ? " open" : ""}`} onPointerEnter={openMega} onPointerLeave={closeMega}>
            <button className="nav-pill nav-menu" aria-expanded={mega} aria-controls="nav-mega" aria-label={mega ? "Close site menu" : "Open site menu"} onClick={toggleMega}>
              {current && <span className="nm-cur">{current}</span>}
              <span className="nm-lbl">Menu</span>
              <span className="nm-burger" aria-hidden="true"><i /><i /></span>
            </button>
            <div id="nav-mega" className="mega" aria-hidden={!mega}>
              <nav className="mega-grid" aria-label="Main">
                {NAV.map((n, i) => (
                  <Link key={n.href} href={n.href} className={`mega-link${isActive(n.href) ? " active" : ""}`} onClick={() => setMega(false)} tabIndex={mega ? 0 : -1} style={{ ["--dl" as string]: `${20 + i * 18}ms` }}>
                    <em>{String(i + 1).padStart(2, "0")}</em>
                    <span className="ml-t">{n.label}</span>
                    <Icon name="arrowUpRight" />
                  </Link>
                ))}
              </nav>
              <div className="mega-foot">
                <Socials />
                <Link className="nav-cta" href="/contact" onClick={() => setMega(false)}>
                  Let&apos;s talk <Icon name="arrowUpRight" />
                </Link>
                <div className="nav-pill nav-btheme">
                  <span>Theme</span>
                  <ThemeSwitcher />
                </div>
              </div>
            </div>
          </div>
          <Link className="nav-cta" href="/contact">
            Let&apos;s talk <Icon name="arrowUpRight" />
          </Link>
        </div>
      </div>
      {mega && <button className="nav-scrim" aria-label="Close menu" onClick={() => setMega(false)} />}
    </header>
  );
}

function Socials() {
  return (
    <div className="nav-pill nav-bsoc" role="group" aria-label="Find me online">
      <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
      <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
      <a href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
    </div>
  );
}
