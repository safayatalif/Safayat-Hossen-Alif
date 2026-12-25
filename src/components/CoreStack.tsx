import type { CSSProperties } from "react";
import Link from "next/link";
import { CORE_LAYERS, getTech } from "@/data/tech";
import { Reveal } from "./Reveal";
import { TechLogo } from "./TechLogo";

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** The core stack as a real stack: three plates one above the other, the logos standing on them and data running between them. */
export function CoreStack() {
  return (
    <Reveal>
      <div className="iso-box">
        <div className="iso">
          <span className="iso-wire l" aria-hidden="true" /><span className="iso-wire r" aria-hidden="true" />
          {CORE_LAYERS.map((l, k) => (
            <div className="iso-row" key={l.name} style={v({ "--k": k, zIndex: CORE_LAYERS.length - k })}>
              <div className="iso-lift" aria-hidden="true">
                <div className="iso-plate">
                  {l.slugs.map((s, i) => (
                    <span className="iso-t" key={s} style={v({ "--i": i + k * 2 })}><TechLogo slug={s} name={getTech(s)?.name ?? s} /></span>
                  ))}
                </div>
              </div>
              <div className="iso-say">
                <b>{l.name}</b>
                <span>
                  {l.slugs.map((s) => <Link key={s} href={`/tech#${s}`}>{getTech(s)?.name}</Link>)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
