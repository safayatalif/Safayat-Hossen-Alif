import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import { breadcrumbLd, personLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Icon, type IconName } from "@/components/icons";
import { Scene, type SceneKind } from "@/components/Scene";
import { CV_URL } from "@/data/cv";
import { EXPERIENCE, EDUCATION, CERTS, VENTURES } from "@/data/site";
import { LIVE_COUNT } from "@/data/projects";

export const metadata: Metadata = pageMeta({ ...PAGE_META.experience, path: "/experience", image: "experience" });

const ART: SceneKind[] = ["agent", "code", "hospital"];

const HIGHLIGHTS: { icon: IconName; n: string; t: string }[] = [
  { icon: "rocket", n: "L2 → Lead", t: "Promoted to Lead Software Engineer at Gigabit" },
  { icon: "building", n: "5", t: "Hospitals running the H360 ERP I rolled out" },
  { icon: "globe", n: String(LIVE_COUNT), t: "Live products I worked on" },
  { icon: "user", n: "100%", t: "Pull requests reviewed for the team I lead" },
];

const GRAPH = [
  { x: 60, y: 150, label: "Implementation Engineer", when: "Aug 2023" },
  { x: 240, y: 110, label: "Software Engineer", when: "Dec 2024" },
  { x: 420, y: 70, label: "Software Engineer L2", when: "Gigabit" },
  { x: 600, y: 30, label: "Lead Software Engineer", when: "Gigabit · now" },
];

function cgpa(score: string) {
  const m = score.match(/([\d.]+)\s*\/\s*([\d.]+)/);
  return m ? Math.round((parseFloat(m[1]) / parseFloat(m[2])) * 100) : 0;
}

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Experience", path: "/experience" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead xp-head">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Experience</div>
            <div className="xp-hero" data-bot-say="git log --career">
              <Reveal>
                <div>
                  <h1 className="ph-title xp-title">
                    <span>3+ years,</span> <span className="ac">rollout to lead</span>
                  </h1>
                  <p className="ph-desc">I started with hospital ERP rollouts. Now I lead product work at Gigabit and build for its sister companies.</p>
                  {CV_URL && <a className="btn btn-primary" style={{ marginTop: 22 }} href={CV_URL} download>Download CV</a>}
                </div>
              </Reveal>
            </div>
            <Reveal delay={80}>
              <svg className="xp-graph" viewBox="0 0 660 212" role="img" aria-label="Career path from Implementation Engineer to Software Engineer, Software Engineer L2 and Lead Software Engineer">
                <path className="xp-g-base" d="M20 150 H640" />
                <path className="xp-g-path" d="M20 150 H60 C150 150 150 110 240 110 C330 110 330 70 420 70 C510 70 510 30 600 30 H640" />
                {GRAPH.map((g, i) => {
                  const y = g.y;
                  // first label grows right, last grows left, so none leaves the screen
                  const anchor = i === 0 ? "start" : i === GRAPH.length - 1 ? "end" : "middle";
                  const tx = i === 0 ? 20 : i === GRAPH.length - 1 ? 640 : g.x;
                  return (
                    <g key={g.label} className="xp-g-node" style={{ ["--i" as string]: i }}>
                      <circle cx={g.x} cy={y} r="9" />
                      <text x={tx} y={y + 32} textAnchor={anchor} className="xp-g-t">{g.label}</text>
                      <text x={tx} y={y + 50} textAnchor={anchor} className="xp-g-w">{g.when}</text>
                    </g>
                  );
                })}
              </svg>
            </Reveal>
          </div>
        </header>

        <section className="sec xp-sec">
          <div className="wrap">
            <div className="xp-line">
              <i className="xp-rail" aria-hidden="true"><i /></i>
              {EXPERIENCE.map((e, i) => (
                <div className={`xp-i ${i % 2 ? "r" : "l"}`} key={e.role + e.period}>
                  <Reveal className="xp-txt">
                    <div>
                      <span className="xp-when">{e.period}</span>
                      <h2>{e.role}</h2>
                      {"steps" in e && e.steps && (
                        <div className="xp-steps" aria-label="Promotion path">
                          {e.steps.map((st, k) => (
                            <span key={st}>{k > 0 && <Icon name="arrowRight" />}{st}</span>
                          ))}
                        </div>
                      )}
                      <div className="xp-co"><Icon name="building" /> {e.company} · {e.meta.split(" · ")[0]}</div>
                      <ul>
                        {e.points.slice(0, 3).map((p, j) => (
                          <li key={j} style={{ ["--j" as string]: j }}>{p}</li>
                        ))}
                      </ul>
                      <div className="xp-tags">
                        {e.tags.map((t) => <span key={t}>{t}</span>)}
                      </div>
                    </div>
                  </Reveal>
                  <span className="xp-dot" aria-hidden="true"><i /></span>
                  <div className="xp-art"><Scene kind={ART[i] ?? "code"} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="ventures">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Gigaverse companies</div>
              <h2 className="sec-title">My role in each company</h2>
              <p className="sec-desc">Gigabit is one of the companies in the Gigaverse studio. I work across all of them, with a title in each.</p>
            </Reveal>
            <ol className="srows">
              {VENTURES.map((v, i) => (
                <li key={v.slug}>
                  <Reveal delay={i * 50}>
                    <Link className="srow" href={`/projects/${v.slug}`}>
                      <span className="srow-n">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="srow-t">{v.role}</h3>
                      <p className="srow-d"><b>{v.company}</b><br />{v.what}</p>
                      <span className="srow-ic" aria-hidden="true"><Icon name={v.icon} /></span>
                      <span className="srow-go" aria-hidden="true"><Icon name="arrowUpRight" /></span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec xp-hl-sec">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Highlights</div>
              <h2 className="sec-title">In numbers</h2>
            </Reveal>
            <div className="xp-hl">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal key={h.t} delay={i * 70} className="xp-h-w">
                  <div className="xp-h">
                    <span className="xp-h-ic"><Icon name={h.icon} /></span>
                    <b>{h.n}</b>
                    <p>{h.t}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec xp-edu-sec">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Education</div>
              <h2 className="sec-title">Where I studied</h2>
            </Reveal>
            <div className="xp-edu">
              <i className="xp-edu-rail" aria-hidden="true" />
              {EDUCATION.map((e, i) => (
                <Reveal key={e.title} delay={i * 90}>
                  <div className="xp-e" style={{ ["--cg" as string]: `${cgpa(e.score)}%` }}>
                    <span className="xp-e-ic"><Icon name="grad" /></span>
                    <span className="xp-e-when">{e.when}</span>
                    <h3>{e.title}</h3>
                    <p>{e.sub}</p>
                    <div className="xp-e-bar"><i /></div>
                    <b>{e.score}</b>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec xp-cert-sec">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Certificates &amp; training</div>
              <h2 className="sec-title">Courses I took</h2>
            </Reveal>
            <div className="xp-certs">
              {CERTS.map((c, i) => (
                <Reveal key={c.title} delay={i * 70}>
                  <div className="xp-c" style={{ ["--i" as string]: i }}>
                    <span className="xp-logo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.logo} alt={`${c.org} logo`} width={80} height={80} loading="lazy" />
                    </span>
                    <h3>{c.title}</h3>
                    <span>{c.sub}</span>
                    <em>{c.when}</em>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Cta title="Looking for an engineer?" text="I'm open to engineering roles, product builds and AI automation projects." />
      </main>
      <Footer />
    </>
  );
}
