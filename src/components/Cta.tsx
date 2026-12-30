import Link from "next/link";
import { Icon } from "./icons";
import { SITE } from "@/data/site";
import { Reveal } from "./Reveal";
import { Solid } from "./Solid";
import { Toon } from "./Toon";

/** Your letter lands in the box and the flag goes up. */
const Letter = () => (
  <svg className="art" viewBox="0 0 340 300" aria-hidden="true">
    <path className="sp-cloud" d="M212 62 a13 13 0 0 1 13 -13 a18 18 0 0 1 34 -3 a14 14 0 0 1 11 16 Z" />
    <path className="k way" d="M26 122 C60 40 168 34 200 158" />
    <g className="sp-tree"><path d="M64 298 V256" /><circle cx="64" cy="236" r="24" /></g>
    <rect className="d" x="230" y="222" width="12" height="76" />
    <g className="cw-flag"><path className="a" d="M292 172 V122 H318 V140 H299 V172 Z" /></g>
    <path className="c" d="M166 224 V180 C166 156 182 140 204 140 H270 C292 140 306 156 306 180 V224 Z" />
    <path className="c" d="M166 224 V180 C166 156 182 140 204 140 C226 140 242 156 242 180 V224 Z" />
    <path className="k slot" d="M186 180 H222" />
    <g className="cw-mail"><g><g>
      <rect className="c" x="-25" y="-17" width="50" height="34" rx="3" />
      <path className="k" d="M-25 -14 L0 5 L25 -14" />
      <circle className="a" cx="0" cy="3" r="5" />
    </g></g></g>
  </svg>
);

/** The page is put together block by block, then it is live. */
const Site = () => (
  <svg className="art" viewBox="0 0 340 300" aria-hidden="true">
    <path className="sp-cloud b" d="M20 74 a11 11 0 0 1 11 -11 a15 15 0 0 1 28 -2 a12 12 0 0 1 9 13 Z" />
    <g className="sp-tree b"><path d="M304 298 V264" /><circle cx="304" cy="248" r="18" /></g>
    <path className="k" d="M84 236 L66 298 M230 236 L248 298 M157 236 V298" />
    <rect className="c" x="30" y="78" width="254" height="160" rx="10" />
    <path className="k" d="M30 104 H284 M46 91 H47 M60 91 H61 M74 91 H75" />
    <g className="cw-b" style={{ ["--i" as string]: 0 }}><rect className="cal" x="44" y="118" width="116" height="54" rx="5" /></g>
    <g className="cw-b" style={{ ["--i" as string]: 1 }}><rect className="d" x="174" y="122" width="92" height="9" rx="4.5" /><rect className="t2" x="174" y="139" width="74" height="7" rx="3.5" /></g>
    <g className="cw-b" style={{ ["--i" as string]: 2 }}><rect className="a" x="174" y="155" width="50" height="17" rx="8.5" /></g>
    {[0, 1, 2].map((i) => (
      <g key={i} className="cw-b" style={{ ["--i" as string]: 3 + i }}><rect className="ct" x={44 + i * 76} y="184" width="68" height="40" rx="5" /></g>
    ))}
    <g className="cw-live">
      <circle className="a" cx="284" cy="78" r="25" />
      <path className="tick" d="M273 79 L281 87 L296 70" />
    </g>
  </svg>
);

/** Closing call to action: the ask on top, and under it what happens next, on one street with the cartoon in the middle. */
export function Cta({
  title = "Have a project in mind?",
  text = "SaaS products, business systems and AI automation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="sec cta-sec">
      <div className="wrap">
        <div className="cw-top">
          <div>
            <div className="eyebrow">Let&apos;s Work Together</div>
            <h2>{title}</h2>
          </div>
          <div className="cw-side">
            <p>{text}</p>
            <div className="cw-acts">
              <Link className="btn btn-primary" href="/contact">
                Start a Project <Icon name="arrowUpRight" />
              </Link>
              <a className="cta-mail" href={`mailto:${SITE.email}`}>
                <Icon name="mail" /> {SITE.email}
              </a>
            </div>
          </div>
        </div>
        <Reveal>
          <ol className="cw">
            <li>
              <div className="cw-pic"><Solid kind="mail"><Letter /></Solid></div>
              <span>You send the idea</span>
            </li>
            <li className="cw-me">
              <div className="cw-pic">
                <svg className="cw-disc" viewBox="0 0 200 200" aria-hidden="true">
                  <circle className="t" cx="100" cy="100" r="82" />
                  <circle className="cw-rays" cx="100" cy="100" r="94" />
                </svg>
                <Toon pose="wave" className="cta-toon" />
                <Solid kind="laptop" className="cw-lap"><svg className="art" viewBox="0 0 220 110" aria-hidden="true">
                  <rect className="dk" x="40" y="6" width="140" height="92" rx="9" />
                  <path className="tick" d="M98 40 L84 52 L98 64 M122 40 L136 52 L122 64" />
                  <path className="c" d="M22 98 H198 L206 109 H14 Z" />
                </svg></Solid>
              </div>
              <span>I plan it and build it</span>
            </li>
            <li>
              <div className="cw-pic"><Solid kind="site"><Site /></Solid></div>
              <span>It goes live</span>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
