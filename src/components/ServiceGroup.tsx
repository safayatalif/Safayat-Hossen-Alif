"use client";

import { useEffect, useRef, useState } from "react";
import type { SERVICE_MAP } from "@/data/site";
import { Reveal } from "./Reveal";
import { ServiceProof, type Proof } from "./ServiceProof";
import { Stage3D } from "./Stage3D";

type Group = Omit<(typeof SERVICE_MAP)[number], "items"> & { items: (Omit<(typeof SERVICE_MAP)[number]["items"][number], "proof"> & { proof: Proof })[] };

/** One group of services: the list scrolls, the 3D picture stays in view and changes to the service being read. */
export function ServiceGroup({ g }: { g: Group }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const b = el.getBoundingClientRect(), vh = window.innerHeight;
      if (b.bottom < -vh || b.top > vh * 2) return;
      // the line the eye is on: the middle, or lower on a phone, where the picture has the upper part
      const line = vh * (window.innerWidth > 900 ? 0.5 : 0.7);
      let best = 0, gap = Infinity;
      [...el.children].forEach((li, i) => {
        const r = li.getBoundingClientRect(), d = line < r.top ? r.top - line : line > r.bottom ? line - r.bottom : 0;
        if (d < gap) { gap = d; best = i; }
      });
      setOn(best);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(read); };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <section className="sv" id={g.id} aria-labelledby={`${g.id}-t`}>
      {g.was?.map((id) => <span key={id} id={id} className="sv-was" />)}
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{g.name}</div>
          <h2 className="sec-title" id={`${g.id}-t`}>{g.title}</h2>
        </Reveal>
        <div className="sv-body">
          <div className="sv-stage"><Stage3D kind={g.items[on].scene} /></div>
          <ol className="sv-list" ref={list}>
            {g.items.map((s, i) => (
              <li key={s.id} id={s.id} className={i === on ? "on" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && window.innerWidth > 900 && setOn(i)}>
                <h3>{s.title}</h3>
                <p className="sv-d">{s.desc}</p>
                <ServiceProof items={s.proof} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
