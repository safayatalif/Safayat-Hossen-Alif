import type { ReactNode } from "react";
import { Db, G, Ic, Move, No, Ok, T, Tip, Wire, type Drawing } from "./kit";

const MARK = ["bd", "ba", "bt"], NAME = ["A", "B", "C"];
/** a hospital with its letter */
const Hosp = ({ x, y, i, s = 1 }: { x: number; y: number; i: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="b" d="M-20 24 V-14 H20 V24 Z" /><rect className={MARK[i]} x="-13" y="-7" width="26" height="24" rx="6" />
    <T x={0} y={10} t={NAME[i]} c={i === 0 ? "m od" : "m"} /><path className="la" d="M0 -28 V-18 M-5 -23 H5" />
  </g>
);

export const threeModels: Drawing = {
  title: "Three ways to keep hospitals apart",
  label:
    "Silo: hospitals A, B and C each have their own database. Bridge: they share one database, and each has its own schema in it. Pool: they share the same tables, and every row carries the letter of its hospital.",
  steps: [
    { say: "Silo: a database for each hospital. The strongest separation, and the highest cost." },
    { say: "Bridge: one database, a schema for each. Migrations multiply with every tenant." },
    { say: "Pool: shared tables, with the tenant on every row. Cheapest to run, but one missing filter can leak data." },
  ],
  h: [320, 660],
  draw: (n) => {
    const col = (i: number) => (n ? { x: 210, y: 14 + i * 218 } : { x: 140 + i * 270, y: 14 });
    const cell = (i: number, on: string, name: string, body: (x: number, y: number) => ReactNode) => {
      const { x, y } = col(i);
      return (
        <G on={on} dim key={name}>
          {[0, 1, 2].map((k) => <Hosp key={k} x={x + (k - 1) * 74} y={y + 34} i={k} />)}
          {body(x, y)}
          <T x={n ? 14 : x} y={n ? y + 116 : y + 290} t={name} c="n" a={n ? "start" : "middle"} />
        </G>
      );
    };
    return (
      <>
        {cell(0, "1-", "Silo", (x, y) => [0, 1, 2].map((k) => <g key={k}><Wire d={`M${x + (k - 1) * 74} ${y + 64} V${y + 108}`} run="1" /><Db x={x + (k - 1) * 74} y={y + (n ? 146 : 156)} w={56} h={n ? 72 : 88} c={k ? MARK[k] : "b"} /><T x={x + (k - 1) * 74} y={y + (n ? 156 : 168)} t={NAME[k]} /></g>))}
        {cell(1, "2-", "Bridge", (x, y) => (
          <>
            {[0, 1, 2].map((k) => <Wire key={k} d={`M${x + (k - 1) * 74} ${y + 64} C${x + (k - 1) * 74} ${y + 92} ${x + (k - 1) * 56} ${y + 84} ${x + (k - 1) * 56} ${y + 112}`} run="2" />)}
            <Db x={x} y={y + (n ? 150 : 172)} w={196} h={n ? 92 : 128} />
            {[0, 1, 2].map((k) => <g key={k}><rect className={k ? MARK[k] : "b"} x={x + (k - 1) * 58 - 24} y={y + (n ? 146 : 158)} width="48" height={n ? 36 : 56} rx="8" /><T x={x + (k - 1) * 58} y={y + (n ? 169 : 191)} t={NAME[k]} /></g>)}
          </>
        ))}
        {cell(2, "3-", "Pool", (x, y) => (
          <>
            {[0, 1, 2].map((k) => <Wire key={k} d={`M${x + (k - 1) * 74} ${y + 64} C${x + (k - 1) * 74} ${y + 92} ${x + (k - 1) * 30} ${y + 80} ${x + (k - 1) * 30} ${y + 104}`} run="3" />)}
            <rect className="b" x={x - 98} y={y + 108} width="196" height={n ? 88 : 144} rx="12" />
            {(n ? [0, 1, 2] : [0, 1, 0, 2, 1]).map((k, r) => <g key={r}><rect className={k ? MARK[k] : "bd"} x={x - 86} y={y + 118 + r * 26} width="26" height="20" rx="5" /><T x={x - 73} y={y + 132 + r * 26} t={NAME[k]} c={k ? "m" : "m od"} /><path className="g" d={`M${x - 46} ${y + 128 + r * 26} h${r % 2 ? 96 : 126}`} /></g>)}
          </>
        ))}
      </>
    );
  },
};

export const rowGuard: Drawing = {
  title: "Let the database do the filtering",
  label:
    "Hospital A asks a shared table for its patients. When a filter is forgotten, the rows of hospitals B and C come back too. With row-level security there is a guard in the database, and only the rows of hospital A get through.",
  steps: [
    { say: "All hospitals share one table. Hospital A asks for its patients." },
    { say: "Somebody forgot the filter. The rows of the others come back too." },
    { say: "With row-level security, the database lets only A's rows through, in every query." },
  ],
  h: [290, 536],
  draw: (n) => {
    const rows = [0, 1, 0, 2, 1, 0];
    const t = n ? { x: 104, y: 14, w: 242 } : { x: 34, y: 36, w: 230 }, r = n ? { x: 104, y: 316, w: 150 } : { x: 520, y: 36, w: 130 };
    const Row = ({ x, y, k, w }: { x: number; y: number; k: number; w: number }) => (
      <><rect className={k ? MARK[k] : "bd"} x={x} y={y} width="28" height="24" rx="6" /><T x={x + 14} y={y + 17} t={NAME[k]} c={k ? "m" : "m od"} /><path className="g" d={`M${x + 42} ${y + 12} H${x + w}`} /></>
    );
    return (
      <>
        <rect className="b" x={t.x} y={t.y} width={t.w} height="222" rx="12" /><T x={t.x + 14} y={t.y + 24} t="patients" a="start" /><path className="l" d={`M${t.x} ${t.y + 36} H${t.x + t.w}`} />
        {rows.map((k, i) => <Row key={i} x={t.x + 12} y={t.y + 46 + i * 28} k={k} w={t.w - (i % 2 ? 50 : 30)} />)}
        {n ? <Hosp x={48} y={410} i={0} s={1.25} /> : <Hosp x={756} y={150} i={0} s={1.5} />}
        <T x={n ? 48 : 756} y={n ? 462 : 212} t="Hospital A" />
        <G on="1"><Wire d={n ? "M48 372 V140 Q48 125 62 125 H100" : `M720 150 H${t.x + t.w + 8}`} run="1" />{n ? <Tip x={98} y={125} /> : <Tip x={272} y={150} r={180} />}</G>
        <G on="2-"><Wire d={n ? "M200 240 V312" : "M268 150 H512"} run="2,3" /></G>
        <G on="2-">
          {rows.map((k, i) => {
            const place = rows.slice(0, i).filter((z) => z === 0).length;
            return k === 0 ? (
              <Move key={i} x={r.x} y={r.y}><G at={`1:0,${46 + i * 28} 3:0,${n ? 40 + place * 32 : 72 + place * 32}`}><Row x={12} y={0} k={0} w={r.w - 10} /></G></Move>
            ) : <G key={i} on="2"><Row x={r.x + 12} y={r.y + 46 + i * 28} k={k} w={r.w - 10} /></G>;
          })}
          <T x={r.x + 12} y={r.y + 24} t="the answer" c="s" a="start" />
        </G>
        <G on="2" pop><No x={n ? 280 : 672} y={n ? 420 : 60} r={16} /></G>
        <G on="3-" pop><rect className="b hb" x={n ? 178 : 366} y={n ? 252 : 124} width={n ? 44 : 52} height={n ? 44 : 52} rx="14" /><Ic n="lock" x={n ? 200 : 392} y={n ? 274 : 150} s={26} /></G>
        <G on="3-"><T x={n ? 232 : 392} y={n ? 279 : 202} t={n ? "row-level\nsecurity" : "row-level security"} c="m acc" a={n ? "start" : "middle"} /><Ok x={n ? 280 : 672} y={n ? 390 : 124} r={16} /></G>
      </>
    );
  },
};
