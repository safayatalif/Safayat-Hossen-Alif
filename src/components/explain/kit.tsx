import type { CSSProperties, ReactNode } from "react";
import { STILL, inStep, placeAt } from "@/lib/explain";
import { Icon, type IconName } from "../icons";
import type { Step } from "./Explainer";

/** One explaining drawing. `draw` is called twice: for a wide page (820 units) and, with n = true, for a phone (360 units). */
export type Drawing = {
  title: string;
  /** what the picture shows, for people who can't see it */
  label: string;
  steps: Step[];
  /** heights of the wide and the narrow picture */
  h: [number, number];
  draw: (n: boolean) => ReactNode;
};

type Kids = { children?: ReactNode };
type At = { x: number; y: number };

/** A part of the picture. on: when it shows (dim: faint instead of gone). hot: when it is marked. at: where it stands. */
export function G({ on, hot, at, dim, pop, children }: Kids & { on?: string; hot?: string; at?: string; dim?: boolean; pop?: boolean }) {
  const cls = [on && "ex-g", dim && "dim", pop && "pop", at && "ex-m", on && inStep(on, STILL) && "on", hot && "ex-h", hot && inStep(hot, STILL) && "hot"];
  return (
    <g className={cls.filter(Boolean).join(" ") || undefined} data-on={on} data-hot={hot} data-at={at} style={at ? ({ transform: placeAt(at, STILL) } as CSSProperties) : undefined}>
      {children}
    </g>
  );
}

export const Move = ({ x, y, children }: At & Kids) => <g transform={`translate(${x} ${y})`}>{children}</g>;

/** Text. c: m label, s small note, n name, b big. a: anchor. A line break in the text starts a new line. */
export function T({ x, y, t, c = "m", a = "middle", lh = 18 }: At & { t: string; c?: string; a?: "start" | "middle" | "end"; lh?: number }) {
  const lines = t.split("\n");
  return (
    <text className={c} x={x} y={y} textAnchor={a}>
      {lines.length === 1 ? t : lines.map((l, i) => <tspan key={i} x={x} dy={i ? lh : 0}>{l}</tspan>)}
    </text>
  );
}

/** A line between two parts. run: the steps in which something travels along it (rev: backwards). */
export function Wire({ d, run, rev, dash, cut }: { d: string; run?: string; rev?: boolean; dash?: boolean; cut?: boolean }) {
  return (
    <>
      <path className={`w${dash ? " dash" : ""}${cut ? " cut" : ""}`} d={d} />
      {run && (
        <G on={run}>
          <path className={`go${rev ? " rev" : ""}`} d={d} pathLength={100} />
        </G>
      )}
    </>
  );
}

/** Arrow head at x,y. r: 0 right, 90 down, 180 left, 270 up */
export const Tip = ({ x, y, r = 0, c = "wt" }: At & { r?: number; c?: string }) => <path className={c} transform={`translate(${x} ${y}) rotate(${r})`} d="M-7 -5.5 L1 0 L-7 5.5" />;

const wide = (t: string) => t.length * 8.1;

/** A label that travels or stands on its own, centred on x,y */
export function Pill({ x, y, t, c = "b", w = wide(t) + 26 }: At & { t: string; c?: string; w?: number }) {
  return (
    <>
      <rect className={c} x={x - w / 2} y={y - 15} width={w} height="30" rx="15" />
      <T x={x} y={y + 4.7} t={t} c={c === "bd" ? "m od" : "m"} />
    </>
  );
}

export const Ok = ({ x, y, r = 12 }: At & { r?: number }) => (
  <g><circle className="f1" cx={x} cy={y} r={r} /><path className="tick" d={`M${x - r * 0.42} ${y + r * 0.02} L${x - r * 0.1} ${y + r * 0.36} L${x + r * 0.46} ${y - r * 0.32}`} /></g>
);
export const No = ({ x, y, r = 12 }: At & { r?: number }) => (
  <g><circle className="fi" cx={x} cy={y} r={r} /><path className="tick" d={`M${x - r * 0.34} ${y - r * 0.34} L${x + r * 0.34} ${y + r * 0.34} M${x + r * 0.34} ${y - r * 0.34} L${x - r * 0.34} ${y + r * 0.34}`} /></g>
);

/** Person, centred, 44 wide and 52 high */
export const Person = ({ x, y, c = "ba" }: At & { c?: string }) => (
  <Move x={x} y={y}><circle className="b" cx="0" cy="-14" r="11" /><path className={c} d="M-22 26 C-22 2 22 2 22 26 Z" /></Move>
);

/** Robot head, centred, 52 wide and 50 high */
export const Bot = ({ x, y }: At) => (
  <Move x={x} y={y}>
    <path className="l" d="M0 -17 V-26" /><circle className="f1" cx="0" cy="-28" r="3.5" />
    <rect className="b" x="-26" y="-17" width="52" height="42" rx="13" />
    <rect className="fi" x="-19" y="-8" width="38" height="20" rx="8" />
    <circle className="f2" cx="-8" cy="2" r="3.2" /><circle className="f2" cx="8" cy="2" r="3.2" />
  </Move>
);

/** Database, centred */
export const Db = ({ x, y, w = 76, h = 84, c = "b" }: At & { w?: number; h?: number; c?: string }) => {
  const r = Math.min(w * 0.17, 17), a = w / 2;
  return (
    <Move x={x} y={y}>
      <path className={c} d={`M${-a} ${-h / 2 + r} V${h / 2 - r} C${-a} ${h / 2 + r * 0.35} ${a} ${h / 2 + r * 0.35} ${a} ${h / 2 - r} V${-h / 2 + r}`} />
      <ellipse className="ba" cx="0" cy={-h / 2 + r} rx={a} ry={r} />
    </Move>
  );
};

/** Server, centred */
export const Server = ({ x, y, w = 92, h = 64, c = "b" }: At & { w?: number; h?: number; c?: string }) => (
  <Move x={x} y={y}>
    <rect className={c} x={-w / 2} y={-h / 2} width={w} height={h} rx="8" />
    <path className="l" d={`M${-w / 2} 0 H${w / 2}`} />
    {[-h / 4, h / 4].map((v) => <g key={v}><circle className="f1" cx={-w / 2 + 14} cy={v} r="3.6" /><path className="g" d={`M${-w / 2 + 28} ${v} H${w / 2 - 14}`} /></g>)}
  </Move>
);

/** Window of an app or a website, from its top left corner */
export const Win = ({ x, y, w, h, c = "b" }: At & { w: number; h: number; c?: string }) => (
  <>
    <rect className={c} x={x} y={y} width={w} height={h} rx="10" />
    <path className="l" d={`M${x} ${y + 22} H${x + w}`} />
    <circle className="f1" cx={x + 13} cy={y + 11} r="3" /><circle className="f2" cx={x + 23} cy={y + 11} r="3" /><circle className="f3" cx={x + 33} cy={y + 11} r="3" />
  </>
);

/** Sheet of paper with lines, from its top left corner */
export const Doc = ({ x, y, w = 46, h = 58, n = 4, c = "b" }: At & { w?: number; h?: number; n?: number; c?: string }) => (
  <>
    <path className={c} d={`M${x} ${y + 4} Q${x} ${y} ${x + 4} ${y} H${x + w - 13} L${x + w} ${y + 13} V${y + h - 4} Q${x + w} ${y + h} ${x + w - 4} ${y + h} H${x + 4} Q${x} ${y + h} ${x} ${y + h - 4} Z`} />
    {Array.from({ length: n }, (_, i) => <path key={i} className="g" d={`M${x + 9} ${y + 19 + i * ((h - 28) / Math.max(1, n - 1))} H${x + w - (i % 2 ? 17 : 9)}`} />)}
  </>
);

export const Ic = ({ n, x, y, s = 22, c = "ic" }: At & { n: IconName; s?: number; c?: string }) => <Icon name={n} x={x - s / 2} y={y - s / 2} width={s} height={s} className={c} />;
