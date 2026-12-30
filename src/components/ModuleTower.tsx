"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Department } from "@/data/h360";
import { Icon } from "./icons";
import { Solid } from "./Solid";

const FLOOR = 48, GROUND = 418, LEFT = 34, WIDE = 196;
const v = (o: Record<string, string | number>) => o as CSSProperties;

/**
 * A hospital with one floor per department and one window per module. The list scrolls by, the lift goes to the floor in view.
 * On small screens the building stands above the list and the lift runs by itself.
 */
export function ModuleTower({ items }: { items: Department[] }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-42% 0px -52% 0px" },
    );
    list.current?.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const top = GROUND - FLOOR * items.length;
  return (
    <div className="mt">
      <div className="mt-see">
        <Solid><svg className="art mt-art" viewBox="0 0 320 440" aria-hidden="true">
          <path className="k" d={`M18 ${GROUND} V384 M300 ${GROUND} V372`} />
          <circle className="leaf" cx="18" cy="370" r="15" /><circle className="leaf" cx="300" cy="355" r="18" />

          <path className="k" d={`M196 ${top} V46`} />
          {[9, 17, 25].map((r, i) => <path key={r} className="ka mt-wave" style={v({ "--i": i })} d={`M${196 + r * 0.7} ${46 - r * 0.7} A${r} ${r} 0 0 1 ${196 + r * 0.7} ${46 + r * 0.7}`} />)}
          <circle className="a" cx="196" cy="46" r="4" />
          <path className="k" d={`M92 ${top} V66`} />
          <circle className="c" cx="92" cy="42" r="25" />
          <path className="mt-plus" d="M92 30 V54 M80 42 H104" />

          {items.map((x, i) => {
            const y = GROUND - FLOOR * (i + 1);
            const n = x.modules.length;
            const w = (138 - (n - 1) * 5) / n;
            return (
              <g key={x.id} className={`mt-floor${i === on ? " on" : i < on ? " past" : ""}`} style={v({ "--f": i })}>
                <rect className="mt-wall" x={LEFT} y={y} width={WIDE} height={FLOOR} />
                <Icon name={x.icon} x={LEFT + 11} y={y + 13} width={22} height={22} className="mt-ic" />
                {x.modules.map((m, k) => <rect key={m.t} className="mt-win" x={LEFT + 46 + k * (w + 5)} y={y + 13} width={w} height="22" rx="2.5" style={v({ "--w": k })} />)}
              </g>
            );
          })}

          <rect className="ct" x={LEFT + WIDE} y={top} width="40" height={FLOOR * items.length} />
          <path className="k thin" d={`M${LEFT + WIDE + 20} ${top} V${GROUND}`} />
          <g className="mt-lift" style={v({ "--up": `${-FLOOR * on}px`, "--top": `${-FLOOR * (items.length - 1)}px` })}>
            <rect className="cal" x={LEFT + WIDE + 5} y={GROUND - 43} width="30" height="38" rx="3" />
            <circle className="d" cx={LEFT + WIDE + 20} cy={GROUND - 28} r="5" />
            <path className="d" d={`M${LEFT + WIDE + 11} ${GROUND - 6} C${LEFT + WIDE + 11} ${GROUND - 24} ${LEFT + WIDE + 29} ${GROUND - 24} ${LEFT + WIDE + 29} ${GROUND - 6} Z`} />
          </g>
          <path className="k" d={`M4 ${GROUND} H316`} />
        </svg></Solid>
      </div>

      <div className="mt-list" ref={list}>
        {items.map((x, i) => (
          <div className={`mt-d${i === on ? " on" : ""}`} key={x.id} data-i={i}>
            <h3><Icon name={x.icon} /> {x.name}</h3>
            <p>{x.d}</p>
            <dl>
              {x.modules.map((m) => <div key={m.t}><dt>{m.t}</dt><dd>{m.d}</dd></div>)}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
