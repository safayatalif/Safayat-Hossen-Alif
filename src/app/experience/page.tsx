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
import { Icon } from "@/components/icons";
import { StatArt, type StatKind } from "@/components/Art";
import { Stage3D } from "@/components/Stage3D";
import type { SceneKind } from "@/lib/stage3d/alts";
import { CV_URL } from "@/data/cv";
import { EXPERIENCE, CERTS, VENTURES } from "@/data/site";
import { getProject } from "@/data/projects";
import { StudyPath } from "@/components/StudyPath";
import { VentureDeck } from "@/components/VentureDeck";
import { ProjectRoute } from "@/components/ProjectParts";
import { H360_MODULES } from "@/data/h360";
import type { Step } from "@/data/details";
import "../project.css";

export const metadata: Metadata = pageMeta({ ...PAGE_META.experience, path: "/experience", image: "experience" });

const ART: SceneKind[] = ["agent", "code", "hospital"];

const HIGHLIGHTS: { art: StatKind; n: string; t: string }[] = [
  { art: "lead", n: "L2 → Lead", t: "Promoted to Lead Software Engineer at Gigabit" },
  { art: "hospital", n: String(H360_MODULES), t: "Modules of the H360 hospital ERP I worked on" },
  { art: "reviews", n: "100%", t: "Pull requests reviewed for the team I lead" },
];

const HOSPITAL: Step[] = [
  { icon: "chat", t: "Requirements", d: "I talked to the hospital and wrote down what each department needed." },
  { icon: "code", t: "Development", d: "I developed and improved modules in Laravel and Oracle." },
  { icon: "building", t: "Rollout", d: "I set the system up at the hospital and connected its departments." },
  { icon: "users", t: "Training", d: "I trained the staff who use it every day." },
  { icon: "wrench", t: "IT services", d: "I took care of the IT work that came up during the switch." },
];

const GRAPH = [
  { x: 60, y: 150, label: "Implementation Engineer", when: "Aug 2023" },
  { x: 240, y: 110, label: "Software Engineer", when: "Dec 2024" },
  { x: 420, y: 70, label: "Software Engineer L2", when: "Gigabit" },
  { x: 600, y: 30, label: "Lead Software Engineer", when: "Gigabit · now" },
];

const DECK = VENTURES.map((v) => {
  const { src, alt } = getProject(v.slug)!.cover;
  return { ...v, img: src!, alt: alt! };
});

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
                    <span>From rollout</span> <span className="ac">to lead</span>
                  </h1>
                  <p className="ph-desc">3+ years: hospital ERP first, now product work at Gigabit and its sister companies.</p>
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
                        {e.brief.map((p, j) => (
                          <li key={j} style={{ ["--j" as string]: j }}>{p}</li>
                        ))}
                      </ul>
                      <div className="xp-tags">
                        {e.tags.map((t) => <span key={t}>{t}</span>)}
                      </div>
                    </div>
                  </Reveal>
                  <span className="xp-dot" aria-hidden="true"><i /></span>
                  <div className="xp-art"><Stage3D kind={ART[i] ?? "code"} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProjectRoute
          go="heart"
          eyebrow="Hospital software"
          title="From the first request to a trained team"
          steps={HOSPITAL}
          lead={
            <div className="xp-hosp">
              <p className="sec-desc">
                I worked on a hospital ERP for about 20 months, in implementation and in software engineering, at multiple hospitals. I did every one of these steps,
                and I know what each department does with its module, from registration, wards and lab to pharmacy, accounts and HR.
              </p>
              <Link className="link-arrow" href="/projects/h360-hospital-erp#inside">See all {H360_MODULES} modules <Icon name="arrowRight" /></Link>
            </div>
          }
        />

        <section className="sec" id="ventures">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Gigaverse companies</div>
              <h2 className="sec-title">My role in each company</h2>
            </Reveal>
            <Reveal delay={80}><VentureDeck items={DECK} /></Reveal>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Highlights</div>
              <h2 className="sec-title">In numbers</h2>
            </Reveal>
            <div className="xp-hl">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal key={h.t} delay={i * 90}>
                  <div className="xp-h">
                    <StatArt kind={h.art} />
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
            <StudyPath />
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
                    <svg className="xp-rope" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2 C28 20 72 20 100 2" /></svg>
                    <span className="xp-hang">
                      <i aria-hidden="true" />
                      <span className="xp-logo">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.logo} alt={`${c.org} logo`} width={80} height={80} loading="lazy" />
                      </span>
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
