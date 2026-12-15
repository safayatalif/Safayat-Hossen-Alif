"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/data/site";
import { LogoMark } from "./LogoMark";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Icon } from "./icons";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <nav className="nav">
      <div className="nav-in">
        <Link className="logo" href="/" aria-label="Safayat Hossen Alif — Home">
          <LogoMark />
          <span className="wm">
            Safayat Hossen Alif<b>.</b>
          </span>
        </Link>
        <div className="nav-links">
          {NAV.map((n) => (
            <Link key={n.href} className={isActive(n.href) ? "active" : ""} href={n.href}>
              {n.label}
            </Link>
          ))}
        </div>
        <div className="nav-right">
          <ThemeSwitcher />
          <Link className="btn btn-primary nav-cta" href="/contact">
            Let&apos;s talk <Icon name="arrowUpRight" />
          </Link>
          <button
            className="navtoggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
