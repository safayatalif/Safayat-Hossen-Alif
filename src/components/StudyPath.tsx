import type { CSSProperties } from "react";
import { EDUCATION } from "@/data/site";
import { Reveal } from "./Reveal";
import { Solid } from "./Solid";

const FLOOR = 34;
const GROUND = 300;
const WINDOWS = [0, 1, 2, 3, 4, 5];

const Cap = () => (
  <>
    <path d="M0 -13 L30 0 L0 13 L-30 0 Z" />
    <path className="sp-cap-b" d="M-16 7 V19 C-10 26 10 26 16 19 V7 L0 14 Z" />
    <path className="sp-cap-t" d="M0 0 L24 5 V20" />
  </>
);

/** One school: a floor per year, lit when the year is finished. Its seal hangs on the front, the ring above the roof shows how far the degree is. */
function School({ e }: { e: (typeof EDUCATION)[number] }) {
  const studying = e.years < 4;
  const [nth, unit] = e.stage.split(" ");
  const left = studying ? 100 - (e.years + 1) * 25 : 0;
  return (
    <svg className={`sp-art${studying ? " now" : ""}`} viewBox="0 0 460 326" role="img" aria-label={`${e.title}, ${e.sub.split(" · ")[0]}: ${e.stage}`}>
      <path className="sp-cloud" d="M44 92 a13 13 0 0 1 13 -13 a18 18 0 0 1 34 -3 a14 14 0 0 1 11 16 Z" />
      <path className="sp-cloud b" d="M352 62 a11 11 0 0 1 11 -11 a15 15 0 0 1 28 -2 a12 12 0 0 1 9 13 Z" />

      <circle className="sp-rays" cx="230" cy="86" r="72" />
      <circle className="sp-ring-bg" cx="230" cy="86" r="56" />
      <circle className="sp-ring" cx="230" cy="86" r="56" pathLength={100} style={{ ["--to" as string]: left } as CSSProperties} />
      {studying ? <text className="sp-nth" x="230" y="90">{nth}</text> : <path className="sp-tick" d="M213 76 L225 88 L248 64" pathLength={100} />}
      <text className="sp-of" x="230" y="111">{studying ? unit : e.stage}</text>

      <g className="sp-tree"><path d="M66 300 V262" /><circle cx="66" cy="246" r="22" /></g>
      <g className="sp-tree b"><path d="M404 300 V274" /><circle cx="404" cy="262" r="16" /></g>

      {[0, 1, 2, 3].map((f) => {
        const y = GROUND - FLOOR * (f + 1);
        const state = f < e.years ? "done" : f === e.years ? "now" : "next";
        return (
          <g key={f} className={`sp-floor ${state}`} style={{ ["--f" as string]: f } as CSSProperties}>
            <rect className="sp-wall" x="119" y={y} width="222" height={FLOOR} rx="2" />
            {state !== "next" && WINDOWS.filter((w) => f % 3 === 0 || w < 2 || w > 3).map((w) => (
              <rect key={w} className="sp-win" x={133 + w * 34} y={y + 9} width="24" height="16" rx="2" style={{ ["--w" as string]: w } as CSSProperties} />
            ))}
          </g>
        );
      })}

      <g className="sp-seal">
        <circle cx="230" cy="232" r="41" />
        <image href={e.logo} x="192" y="194" width="76" height="76" />
      </g>

      {studying ? (
        <g className="sp-crane">
          <path d="M374 300 V136 M366 300 L382 284 L366 268 L382 252 L366 236 L382 220 L366 204 L382 188 L366 172 L382 156 M284 142 H420 M374 136 L300 142 M374 136 L414 142" />
          <rect x="404" y="142" width="16" height="13" />
          <g className="sp-load"><path d="M304 142 V160" /><rect x="286" y="160" width="36" height="13" rx="2" /></g>
        </g>
      ) : (
        <>
          <path className="sp-pole" d="M328 164 V118" />
          <path className="sp-flag" d="M328 120 C338 114 346 126 358 120 V138 C346 144 338 132 328 138 Z" />
          <g transform="translate(132 146)"><g className="sp-cap toss"><Cap /></g></g>
        </>
      )}
      <path className="sp-ground" d="M0 300 H460" />
    </svg>
  );
}

/** Where I studied, oldest first: two schools on one street, with a cap flying to the one still going up. */
export function StudyPath() {
  return (
    <Reveal>
      <div className="study">
        <svg className="sp-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 C18 -30 82 -30 100 100" /></svg>
        <span className="sp-fly" aria-hidden="true"><span><Solid><svg viewBox="-34 -18 68 48"><g className="sp-cap"><Cap /></g></svg></Solid></span></span>
        {[...EDUCATION].reverse().map((e) => (
          <div className="sp-s" key={e.title}>
            <Solid><School e={e} /></Solid>
            <span className="sp-when">{e.when}</span>
            <h3>{e.title}</h3>
            <p>{e.sub}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
