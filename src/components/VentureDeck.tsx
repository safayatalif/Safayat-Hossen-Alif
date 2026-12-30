"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "./icons";

type Item = { company: string; role: string; slug: string; img: string; alt: string };
const DELAY = 3400;

/** A deck of product screens that deals itself. The names below pick a company and show the title held there. */
export function VentureDeck({ items }: { items: Item[] }) {
  const n = items.length;
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setOn((a) => (a + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [on, paused, seen, n]);

  /** 0 is the front card, the last one has just been dealt away */
  const place = (k: number) => (k === n - 1 ? "out" : Math.min(k, 4));
  const now = items[on];
  return (
    <div
      ref={ref}
      className={`vd${paused || !seen ? " paused" : ""}`}
      style={{ ["--vd" as string]: `${DELAY}ms` } as CSSProperties}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="vd-top">
        <div className="vd-say" key={on}>
          <b>{now.role}</b>
          <span>at {now.company}</span>
          <Link className="link-arrow" href={`/projects/${now.slug}`}>See the product <Icon name="arrowUpRight" /></Link>
        </div>
        <div className="vd-deck" aria-hidden="true">
          {items.map((it, i) => (
            <span key={it.slug} className="vd-c" data-p={place((i - on + n) % n)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.img} alt={it.alt} width={1280} height={800} loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </div>
      <ul className="vd-tabs">
        {items.map((it, i) => (
          <li key={it.slug}>
            <button type="button" className={i === on ? "on" : undefined} aria-pressed={i === on} onClick={() => setOn(i)}>
              <b>{it.company}</b>
              <span>{it.role}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
