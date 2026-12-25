import type { CSSProperties, ReactNode } from "react";
import type { TechGroup } from "@/data/tech";

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* Small drawings in the style of "Where I studied". Colours come from the theme, motion from globals.css (.art). */

const SERVICE: Record<string, ReactNode> = {
  "ai-agents": (
    <>
      <path className="k flow" d="M75 40 L24 20 M75 40 L24 64 M75 40 L126 20 M75 40 L126 64" />
      {[[24, 20], [24, 64], [126, 20], [126, 64]].map(([x, y], i) => (
        <g key={i} className="pulse" style={v({ "--i": i })}><circle className="c" cx={x} cy={y} r="10" /><circle className="a" cx={x} cy={y} r="4" /></g>
      ))}
      <path className="k" d="M75 22 V13" /><circle className="a" cx="75" cy="11" r="3" />
      <rect className="c" x="54" y="22" width="42" height="38" rx="12" />
      <rect className="d" x="60" y="30" width="30" height="18" rx="7" />
      <g className="look"><circle className="al" cx="69" cy="39" r="2.8" /><circle className="al" cx="81" cy="39" r="2.8" /></g>
    </>
  ),
  fullstack: (
    <>
      <rect className="c" x="14" y="8" width="122" height="68" rx="7" />
      <path className="k" d="M14 22 H136" />
      <path className="k" d="M23 15 H24 M31 15 H32 M39 15 H40" />
      {[34, 46, 26, 40, 20].map((w, i) => (
        <rect key={i} className={`type ${i % 2 ? "t2" : "a"}`} x="23" y={31 + i * 8.6} width={w} height="4" rx="2" style={v({ "--i": i })} />
      ))}
      <rect className="al pop" x="84" y="30" width="43" height="19" rx="3" style={v({ "--i": 1 })} />
      <rect className="t2 pop" x="84" y="54" width="19" height="14" rx="3" style={v({ "--i": 3 })} />
      <rect className="t2 pop" x="108" y="54" width="19" height="14" rx="3" style={v({ "--i": 4 })} />
    </>
  ),
  custom: (
    <>
      <path className="k" d="M22 80 V62" /><circle className="leaf" cx="22" cy="53" r="11" />
      <rect className="c" x="42" y="10" width="84" height="70" rx="2" />
      {[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} className="lit" x={50 + c * 19} y={19 + r * 15} width="12" height="8" rx="1.5" style={v({ "--i": r * 4 + c })} />
      )))}
      <rect className="d" x="76" y="66" width="16" height="14" rx="2" />
      <path className="k" d="M4 80 H146" />
    </>
  ),
  design: (
    <>
      <rect className="k dash" x="20" y="10" width="106" height="62" rx="2" />
      <circle className="al breathe" cx="52" cy="41" r="16" />
      <rect className="t2" x="80" y="26" width="32" height="30" rx="5" />
      {[[20, 10], [126, 10], [20, 72], [126, 72]].map(([x, y]) => <rect key={`${x}${y}`} className="c" x={x - 3.5} y={y - 3.5} width="7" height="7" />)}
      <path className="d drag" d="M104 48 L121 55 L113.5 58 L110.5 65.5 Z" />
    </>
  ),
  "technical-seo": (
    <>
      <rect className="c" x="14" y="5" width="122" height="20" rx="10" />
      <circle className="ka" cx="27" cy="14" r="4" /><path className="ka" d="M30 17 L33.5 20.5" />
      <rect className="t2 type" x="42" y="13" width="66" height="4" rx="2" />
      {[14, 24, 34, 44].map((h, i) => (
        <rect key={h} className={`grow ${i === 3 ? "a" : "al"}`} x={27 + i * 26} y={80 - h} width="18" height={h} rx="2" style={v({ "--i": i })} />
      ))}
      <path className="k" d="M4 80 H146" />
    </>
  ),
  wordpress: (
    <>
      <rect className="c" x="78" y="8" width="64" height="66" rx="6" />
      <path className="k" d="M78 21 H142" />
      {[[84, 27, -72, 18, -24], [112, 27, -76, -10, 18], [84, 50, -62, -34, 32], [112, 50, -66, 10, -14]].map(([x, y, dx, dy, r], i) => (
        <rect key={i} className={`tidy ${i % 3 ? "t2" : "al"}`} x={x} y={y} width="23" height="18" rx="3" style={v({ "--i": i, "--x": `${dx}px`, "--y": `${dy}px`, "--r": `${r}deg` })} />
      ))}
    </>
  ),
  api: (
    <>
      <path className="k flow up" d="M60 44 V34 M75 44 V34 M90 44 V34" />
      <path className="c" d="M52 32 A11 11 0 0 1 56 11 A16 16 0 0 1 86 8 A14 14 0 0 1 98 32 Z" />
      {[[33, 65, 0], [61, 65, 1], [89, 65, 2], [47, 50, 3], [75, 50, 4]].map(([x, y, i]) => (
        <g key={i} className="drop" style={v({ "--i": i })}>
          <rect className="c" x={x} y={y} width="28" height="15" rx="1.5" />
          <path className={i % 2 ? "k thin" : "ka thin"} d={`M${x + 8} ${y + 4} V${y + 11} M${x + 14} ${y + 4} V${y + 11} M${x + 20} ${y + 4} V${y + 11}`} />
        </g>
      ))}
      <path className="k" d="M4 81 H146" />
    </>
  ),
};

export const ServiceArt = ({ id }: { id: string }) => <svg className="art" viewBox="0 0 150 84" aria-hidden="true">{SERVICE[id]}</svg>;

const BASE = <path className="k" d="M4 80 H146" />;

/* one drawing for each part of the stack on the Tech page */
const TECH: Record<TechGroup, ReactNode> = {
  Languages: (
    <>
      <rect className="c" x="34" y="8" width="82" height="60" rx="6" />
      <path className="k" d="M34 20 H116 M42 14 H43 M49 14 H50 M56 14 H57" />
      {[[42, 30], [50, 40], [50, 24], [58, 30], [42, 14]].map(([x, w], i) => (
        <rect key={i} className={`type ${i % 2 ? "t2" : "a"}`} x={x} y={27 + i * 7.6} width={w} height="4" rx="2" style={v({ "--i": i })} />
      ))}
      <path className="ka sway" d="M25 22 C17 22 17 26 17 32 C17 38 17 42 10 42 C17 42 17 46 17 52 C17 58 17 62 25 62" />
      <path className="ka sway b" d="M125 22 C133 22 133 26 133 32 C133 38 133 42 140 42 C133 42 133 46 133 52 C133 58 133 62 125 62" />
      <path className="c" d="M28 68 H122 L128 80 H22 Z" />
      {BASE}
    </>
  ),
  Frontend: SERVICE.fullstack,
  Backend: (
    <>
      <path className="ka flow in" d="M4 26 H42 M36 21 L42 26 L36 31" />
      <path className="k flow in" d="M108 46 H146 M140 41 L146 46 L140 51" />
      <path className="ka flow in" d="M4 64 H42 M36 59 L42 64 L36 69" />
      <rect className="c" x="50" y="6" width="50" height="74" rx="4" />
      <path className="k" d="M50 31 H100 M50 56 H100" />
      {[18.5, 43.5, 68].map((y, r) => (
        <g key={y}>
          <circle className="lit" cx="60" cy={y} r="3.4" style={v({ "--i": r * 3 })} /><circle className="lit" cx="70" cy={y} r="3.4" style={v({ "--i": r * 3 + 1 })} />
          <path className="k thin" d={`M80 ${y - 3} H92 M80 ${y + 3} H92`} />
        </g>
      ))}
      {BASE}
    </>
  ),
  Data: (
    <>
      <path className="k" d="M20 80 V62" /><circle className="leaf" cx="20" cy="53" r="10" />
      {[0, 1, 2].map((i) => <rect key={i} className={`fall ${i === 1 ? "a" : "al"}`} x={56 + i * 14} y="16" width="10" height="10" rx="2" style={v({ "--i": i })} />)}
      <path className="c" d="M44 26 V68 C44 75 58 80 75 80 C92 80 106 75 106 68 V26" />
      <ellipse className="ct" cx="75" cy="26" rx="31" ry="9" />
      <path className="k" d="M44 40 C44 47 58 51 75 51 C92 51 106 47 106 40 M44 54 C44 61 58 65 75 65 C92 65 106 61 106 54" />
      {[0, 1, 2, 3].map((i) => <rect key={i} className={`type ${i % 2 ? "t2" : "a"}`} x="118" y={36 + i * 11} width={i % 2 ? 18 : 26} height="4" rx="2" style={v({ "--i": i })} />)}
      {BASE}
    </>
  ),
  "Realtime & Jobs": (
    <>
      <path className="ka flow" d="M50 30 H100" /><path className="k flow in" d="M100 52 H50" />
      {[12, 102].map((x, k) => (
        <g key={x}>
          <rect className="c" x={x} y="8" width="36" height="66" rx="7" />
          <path className="k" d={`M${x + 14} 68 H${x + 22}`} />
          <rect className={`pop ${k ? "t2" : "a"}`} x={x + 6} y="17" width="20" height="9" rx="4.5" style={v({ "--i": k * 2 })} />
          <rect className={`pop ${k ? "a" : "t2"}`} x={x + 11} y="31" width="19" height="9" rx="4.5" style={v({ "--i": 1 + k * 2 })} />
          <rect className="pop al" x={x + 6} y="45" width="15" height="9" rx="4.5" style={v({ "--i": 4 + k })} />
        </g>
      ))}
      {[64, 75, 86].map((x, i) => <circle key={x} className="pulse al" cx={x} cy="41" r="3.4" style={v({ "--i": i * 0.4 })} />)}
      {BASE}
    </>
  ),
  DevOps: SERVICE.api,
  Integrations: (
    <>
      <path className="ka spark" d="M75 14 V24 M75 60 V70 M63 18 L67 26 M87 18 L83 26 M63 66 L67 58 M87 66 L83 58" />
      <g className="plug">
        <path className="k" d="M26 42 C8 42 14 80 -4 80" /><path className="k" d="M58 34 H69 M58 50 H69" />
        <rect className="cal" x="26" y="26" width="32" height="32" rx="7" />
      </g>
      <g className="plug b">
        <path className="k" d="M124 42 C142 42 136 80 154 80" />
        <rect className="c" x="92" y="26" width="32" height="32" rx="7" /><path className="k" d="M92 34 H102 M92 50 H102" />
      </g>
    </>
  ),
  AI: SERVICE["ai-agents"],
};

export const TechArt = ({ group }: { group: TechGroup }) => <svg className="art" viewBox="-4 0 158 84" aria-hidden="true">{TECH[group]}</svg>;

const GROUND = <path className="k" d="M0 160 H260" />;
const Check = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path className="ka" transform={`translate(${x} ${y}) scale(${s})`} d="M-6 0 L-1.5 5 L7 -5" />;

const STAT = {
  /* a step up for each promotion */
  lead: () => (
    <>
      <path className="sp-cloud" d="M30 60 a11 11 0 0 1 11 -11 a15 15 0 0 1 28 -2 a12 12 0 0 1 9 13 Z" />
      {[36, 70, 104].map((h, i) => <rect key={h} className={`rise ${i === 2 ? "cal" : "c"}`} x={40 + i * 60} y={160 - h} width="60" height={h} rx="2" style={v({ "--i": i })} />)}
      <path className="k" d="M208 56 V14" /><path className="sp-flag" d="M208 15 C216 10 224 20 236 15 V31 C224 36 216 26 208 31 Z" />
      <g className="hop"><circle className="a" cx="70" cy="111" r="12" /><circle className="cd" cx="66" cy="109" r="2" /><circle className="cd" cx="75" cy="109" r="2" /></g>
    </>
  ),
  hospitals: () => (
    <>
      <path className="ka beat" pathLength={100} d="M0 26 H52 L60 12 L70 40 L79 20 L85 26 H150 L158 12 L168 40 L177 20 L183 26 H260" />
      {[62, 80, 98, 80, 62].map((h, i) => {
        const x = 9 + i * 50.5;
        return (
          <g key={i} className="rise" style={v({ "--i": i })}>
            <rect className="c" x={x} y={160 - h} width="40" height={h} rx="2" />
            <path className="ka" d={`M${x + 20} ${167 - h} V${179 - h} M${x + 14} ${173 - h} H${x + 26}`} />
            {[0, 1, 2].slice(0, Math.floor((h - 30) / 17)).flatMap((r) => [0, 1].map((c) => (
              <rect key={`${r}${c}`} className="lit" x={x + 7 + c * 15} y={188 - h + r * 17} width="11" height="9" rx="1.5" style={v({ "--i": i * 2 + r + c })} />
            )))}
          </g>
        );
      })}
    </>
  ),
  /* one window for each live product */
  live: (n: number) => (
    <>
      {Array.from({ length: Math.min(n, 24) }, (_, i) => {
        const x = 9 + (i % 6) * 42, y = 20 + Math.floor(i / 6) * 34;
        return (
          <g key={i} className="win" style={v({ "--i": (i % 6) + Math.floor(i / 6) })}>
            <rect className="c" x={x} y={y} width="33" height="25" rx="3" />
            <path className="k thin" d={`M${x} ${y + 7} H${x + 33}`} />
            <rect className={i % 4 === 1 ? "a" : i % 3 ? "t2" : "al"} x={x + 5} y={y + 11} width={i % 2 ? 23 : 14} height="9" rx="1.5" />
          </g>
        );
      })}
    </>
  ),
  reviews: () => (
    <>
      <path className="k" d="M130 146 V160" />
      {[16, 200].map((x, k) => (
        <g key={x} className="rise" style={v({ "--i": k + 1 })}>
          <rect className="c" x={x} y="98" width="44" height="62" rx="4" />
          {[0, 1, 2].map((r) => <g key={r}><rect className="t2" x={x + 8} y={109 + r * 15} width={r === 1 ? 12 : 16} height="4" rx="2" /><Check x={x + 34} y={111 + r * 15} s={0.6} /></g>)}
        </g>
      ))}
      <circle className="sp-rays" cx="130" cy="80" r="66" />
      <circle className="sp-ring-bg" cx="130" cy="80" r="48" />
      <circle className="sp-ring" cx="130" cy="80" r="48" pathLength={100} style={v({ "--to": 0 })} />
      <path className="ka big draw" pathLength={100} d="M108 81 L124 97 L154 65" />
    </>
  ),
};

export type StatKind = keyof typeof STAT;
export const StatArt = ({ kind, n = 0 }: { kind: StatKind; n?: number }) => (
  <svg className="art" viewBox="0 0 260 162" aria-hidden="true">{STAT[kind](n)}{GROUND}</svg>
);
