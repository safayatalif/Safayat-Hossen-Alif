"use client";

import { useEffect, useRef, useState } from "react";
import { TECH, TECH_GROUPS, type Tech, type TechGroup } from "@/data/tech";
import { Reveal } from "./Reveal";
import { TechArt } from "./Art";
import { TechLogo } from "./TechLogo";

const STEP = 2600;

/** One part of the stack: a drawing that moves, the logos, and one line on the logo that is up. */
function Station({ group, items, target }: { group: TechGroup; items: Tech[]; target: string }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* a link to one technology lifts its logo and keeps it up */
  useEffect(() => {
    const i = items.findIndex((t) => t.slug === target);
    if (i < 0) return;
    setOn(i);
    setHeld(true);
  }, [target, items]);

  useEffect(() => {
    if (held || !seen || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setOn((i) => (i + 1) % items.length), STEP);
    return () => clearTimeout(t);
  }, [on, held, seen, items.length]);

  return (
    <div className="ts-st" ref={ref}>
      <Reveal className="ts-art"><TechArt group={group} /></Reveal>
      <Reveal delay={90}>
        <h2 className="ts-h">{group}</h2>
        <ul className="ts-list" onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}>
          {items.map((t, i) => (
            <li key={t.slug} id={t.slug} className={i === on ? "on" : undefined}>
              <button
                type="button"
                aria-pressed={i === on}
                onClick={() => { setOn(i); setHeld(true); }}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { setOn(i); setHeld(true); } }}
              >
                <TechLogo slug={t.slug} name={t.name} />
                <span>{t.name}</span>
              </button>
              <p>{t.short}{t.since && <em> Since {t.since}.</em>}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

const GROUPS = TECH_GROUPS.map((group) => ({ group, items: TECH.filter((t) => t.group === group) }));

export function TechStations() {
  const [target, setTarget] = useState("");
  useEffect(() => {
    const read = () => setTarget(decodeURIComponent(window.location.hash.slice(1)));
    /* links on this page change the address without a hashchange event */
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="/tech#"]');
      if (a) setTarget(a.getAttribute("href")!.split("#")[1]);
    };
    read();
    window.addEventListener("hashchange", read);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("hashchange", read);
      document.removeEventListener("click", click);
    };
  }, []);
  return (
    <div className="ts-all">
      {GROUPS.map((g) => <Station key={g.group} {...g} target={target} />)}
    </div>
  );
}
