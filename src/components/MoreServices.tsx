"use client";

import { useEffect, useRef, useState } from "react";
import type { SERVICES_FULL } from "@/data/site";
import { Scene } from "./Scene";
import { ServiceProof, type Proof } from "./ServiceProof";

type Service = Omit<(typeof SERVICES_FULL)[number], "proof"> & { proof: Proof };

const WIDE = () => window.innerWidth > 900;

/**
 * The other services: names on the left, one shared stage on the right (an accordion on phones).
 * Pointing at a name, choosing it or opening the page with #id shows that service.
 */
export function MoreServices({ items, start }: { items: Service[]; start: number }) {
  const [on, setOn] = useState(items[0].id);
  const timer = useRef(0);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (!items.some((s) => s.id === id)) return;
      setOn(id);
      // on a wide screen show the whole stage, on a phone the opened name
      requestAnimationFrame(() => document.getElementById(id)?.closest(WIDE() ? "ol" : "li")?.scrollIntoView({ block: "start" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      clearTimeout(timer.current);
    };
  }, [items]);

  const choose = (id: string, el: HTMLElement) => {
    clearTimeout(timer.current);
    setOn(id);
    requestAnimationFrame(() => {
      if (!WIDE() && el.getBoundingClientRect().top < 90) el.closest("li")?.scrollIntoView({ block: "start" });
    });
  };

  return (
    <ol className="ms" start={start} onPointerLeave={() => clearTimeout(timer.current)}>
      {items.map((s, i) => (
        <li key={s.id} id={s.id} className={s.id === on ? "on" : undefined}>
          <h3>
            <button
              type="button"
              className="ms-b"
              aria-expanded={s.id === on}
              aria-controls={`${s.id}-panel`}
              onClick={(e) => choose(s.id, e.currentTarget)}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse" || !WIDE()) return;
                // a short wait, so crossing other names on the way to the stage changes nothing
                clearTimeout(timer.current);
                timer.current = window.setTimeout(() => setOn(s.id), 140);
              }}
              onPointerLeave={() => clearTimeout(timer.current)}
            >
              <span>{String(start + i).padStart(2, "0")}</span>
              <b>{s.title}</b>
            </button>
          </h3>
          <div className="ms-panel" id={`${s.id}-panel`}>
            <div className="ms-art"><Scene kind={s.scene} /></div>
            <p className="svx-d">{s.desc}</p>
            <ul className="svx-pts">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <ServiceProof items={s.proof} />
          </div>
        </li>
      ))}
    </ol>
  );
}
