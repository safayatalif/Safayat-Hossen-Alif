import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type { Shot, Step } from "@/data/details";
import { Icon, type IconName } from "./icons";
import { Reveal } from "./Reveal";
import { Solid } from "./Solid";

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** A browser window: three dots, the address, and the page under it. */
export const Win = ({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) => (
  <span className={`pj-win ${className}`.trim()}>
    <span className="pj-bar" aria-hidden="true"><i /><i /><i /><em>{url}</em></span>
    <span className="pj-view">{children}</span>
  </span>
);

/** Top of the page: the home page in front, two inner pages fan out behind it as you scroll. */
export function ProjectStage({ host, alt, main, tall, sides, art }: { host: string; alt: string; main?: string; tall?: boolean; sides: Shot[]; art?: ReactNode }) {
  return (
    <div className={`pj-stage n${sides.length}`}>
      {sides.map((x, i) => (
        <div className={`pj-side ${i ? "r" : "l"}`} key={x.src}>
          <Win url={`${host}${x.path === "/" ? "" : x.path}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.src} alt={x.alt} width={1200} height={750} />
          </Win>
        </div>
      ))}
      <div className="pj-main">
        <Win url={host} className={tall ? "tall" : ""}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {main ? <img src={main} alt={alt} /> : art}
        </Win>
      </div>
    </div>
  );
}

const Ground = () => <path className="k" d="M6 148 H234" />;

/** the product: a window put together piece by piece, with its own sign on top */
const WhatArt = ({ go }: { go: IconName }) => (
  <Solid><svg className="art" viewBox="0 0 240 150" aria-hidden="true">
    <rect className="c" x="34" y="30" width="160" height="118" rx="8" />
    <path className="k" d="M34 50 H194 M46 40 H47 M57 40 H58 M68 40 H69" />
    <g className="pop" style={v({ "--i": 0 })}><rect className="ct" x="48" y="64" width="66" height="40" rx="4" /></g>
    <g className="type" style={v({ "--i": 1 })}><rect className="d" x="126" y="68" width="54" height="7" rx="3.5" /></g>
    <g className="type" style={v({ "--i": 2 })}><rect className="t2" x="126" y="82" width="40" height="6" rx="3" /></g>
    {[0, 1, 2].map((i) => <g key={i} className="pop" style={v({ "--i": 2 + i })}><rect className={i === 1 ? "cal" : "t2"} x={48 + i * 46} y="116" width="38" height="20" rx="4" /></g>)}
    <g className="pj-sign">
      <circle className="c" cx="194" cy="32" r="25" />
      <Icon name={go} x={181} y={19} width={26} height={26} className="pj-sign-ic" />
    </g>
    <Ground />
  </svg></Solid>
);

/** the people it is for */
const Person = ({ x, y, k, on }: { x: number; y: number; k: number; on?: boolean }) => (
  <g className="rise" style={v({ "--i": k })}>
    <path className={on ? "cal" : "c"} d={`M${x - 27} 148 V${y + 48} C${x - 27} ${y + 30} ${x - 15} ${y + 22} ${x} ${y + 22} C${x + 15} ${y + 22} ${x + 27} ${y + 30} ${x + 27} ${y + 48} V148 Z`} />
    <g className={on ? "look" : undefined}>
      <circle className="c" cx={x} cy={y} r="17" />
      <circle className="d" cx={x - 5} cy={y - 1} r="1.8" /><circle className="d" cx={x + 6} cy={y - 1} r="1.8" />
      <path className="k thin" d={`M${x - 5} ${y + 6} Q${x + 1} ${y + 11} ${x + 7} ${y + 6}`} />
    </g>
  </g>
);
const WhoArt = () => (
  <Solid><svg className="art" viewBox="0 0 240 150" aria-hidden="true">
    <Person x={62} y={74} k={0} /><Person x={178} y={74} k={2} /><Person x={120} y={52} k={1} on />
    <g className="pop" style={v({ "--i": 1 })}><path className="a" d="M152 14 h38 a7 7 0 0 1 7 7 v12 a7 7 0 0 1 -7 7 h-24 l-9 8 v-8 h-5 a7 7 0 0 1 -7 -7 v-12 a7 7 0 0 1 7 -7 Z" /><circle className="cd" cx="160" cy="27" r="2.4" /><circle className="cd" cx="171" cy="27" r="2.4" /><circle className="cd" cx="182" cy="27" r="2.4" /></g>
    <Ground />
  </svg></Solid>
);

/** the knot that gets pulled straight */
const ProblemArt = () => (
  <Solid><svg className="art" viewBox="0 0 240 150" aria-hidden="true">
    <path className="k way" d="M10 84 C40 84 44 30 78 34 C120 40 40 118 82 122 C122 126 124 26 88 30 C56 34 66 104 104 96 C130 90 128 84 150 84 H222" />
    <path className="ka pj-knot" pathLength={100} d="M10 84 C40 84 44 30 78 34 C120 40 40 118 82 122 C122 126 124 26 88 30 C56 34 66 104 104 96 C130 90 128 84 150 84 H222" />
    <g className="pop" style={v({ "--i": 4 })}><circle className="cal" cx="214" cy="84" r="16" /><path className="k" d="M207 84 L212 90 L222 78" /></g>
    <Ground />
  </svg></Solid>
);

export function ProjectIdea({ title, go, what, who, problem }: { title: string; go: IconName; what: string; who: string; problem: string }) {
  const cols = [
    { t: "The product", d: what, art: <WhatArt go={go} /> },
    { t: "Who it is for", d: who, art: <WhoArt /> },
    { t: "The problem", d: problem, art: <ProblemArt /> },
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">The idea</div>
          <h2 className="sec-title">What {title} is about</h2>
        </Reveal>
        <div className="pj-idea">
          {cols.map((c, i) => (
            <Reveal key={c.t} delay={i * 110}>
              <div className="pj-idea-i">
                <div className="pj-idea-art">{c.art}</div>
                <div><h3>{c.t}</h3><p>{c.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TOP = 8, AMP = 38;
/** height of the wave at x (0 to 1): crest at the first stop, dip at the next, and so on. CSS does the same sum for the traveller. */
const wave = (x: number, n: number) => TOP + AMP - AMP * Math.cos(Math.PI * (n * x - 0.5));

/** How it works, as a route. The scroll draws the line, the badge rides along it and each stop lights up when it passes. */
export function ProjectRoute({ go, title, steps, eyebrow = "How it works", lead }: { go: IconName; title: string; steps: Step[]; eyebrow?: string; lead?: ReactNode }) {
  const n = steps.length;
  const d = Array.from({ length: 121 }, (_, i) => `${i ? "L" : "M"}${((i / 120) * 1000).toFixed(1)} ${wave(i / 120, n).toFixed(1)}`).join(" ");
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="sec-title">{title}</h2>
          {lead}
        </Reveal>
        <div className="pj-route" style={v({ "--n": n })}>
          <div className="pj-way" aria-hidden="true">
            <svg viewBox={`0 0 1000 ${(TOP + AMP) * 2}`} preserveAspectRatio="none"><path className="bg" d={d} /></svg>
            <svg className="go" viewBox={`0 0 1000 ${(TOP + AMP) * 2}`} preserveAspectRatio="none"><path d={d} /></svg>
          </div>
          <span className="pj-rider" aria-hidden="true"><Icon name={go} /></span>
          <ol>
            {steps.map((x, i) => (
              <li key={x.t} style={v({ "--i": i, "--y": `${wave((i + 0.5) / n, n).toFixed(1)}px` })}>
                <span className="pj-stop" aria-hidden="true"><Icon name={x.icon} /></span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** The next project leans in from the side. */
export function ProjectNext({ slug, title, cat, img, alt, host }: { slug: string; title: string; cat: string; img?: string; alt: string; host: string }) {
  return (
    <section className="sec pj-next-sec">
      <div className="wrap">
        <Link className={`pj-next${img ? "" : " bare"}`} href={`/projects/${slug}`}>
          <span className="pj-next-say">
            <span className="eyebrow">Next project</span>
            <b>{title}</b>
            <em>{cat}</em>
            <span className="link-arrow">Open <Icon name="arrowRight" /></span>
          </span>
          {img && (
            <span className="pj-next-pic" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Win url={host}><img src={img} alt={alt} loading="lazy" /></Win>
            </span>
          )}
        </Link>
      </div>
    </section>
  );
}
