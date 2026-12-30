import type { CSSProperties } from "react";
import Link from "next/link";
import { CORE_LAYERS, getTech } from "@/data/tech";
import { Reveal } from "./Reveal";
import { Plate } from "./Solid";
import { TechLogo } from "./TechLogo";

const v = (o: Record<string, string | number>) => o as CSSProperties;

type Layer = { name: string; slugs: string[] };

/** A stack as a real stack: plates one above the other, the logos standing on them and data running between them. */
export function CoreStack({ layers = CORE_LAYERS }: { layers?: Layer[] }) {
  return (
    <Reveal>
      <div className="iso-box">
        <div className="iso" style={v({ "--n": layers.length })}>
          <span className="iso-wire l" aria-hidden="true" /><span className="iso-wire r" aria-hidden="true" />
          {layers.map((l, k) => (
            <div className="iso-row" key={l.name} style={v({ "--k": k, zIndex: layers.length - k })}>
              <Plate level={k} first={k * 2}>
                <div className={`iso-plate${l.slugs.length === 1 ? " one" : ""}`}>
                  {l.slugs.slice(0, 4).map((s, i) => (
                    <span className="iso-t" key={s} style={v({ "--i": i + k * 2 })}><TechLogo slug={s} name={getTech(s)?.name ?? s} /></span>
                  ))}
                </div>
              </Plate>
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
