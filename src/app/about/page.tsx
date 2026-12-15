import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/icons";
import { EXPERIENCE, EDUCATION, CERTS } from "@/data/site";
import { TechMarquee } from "@/components/TechMarquee";

export const metadata: Metadata = {
  title: "About",
  description: "Lead Software Engineer with 3+ years building enterprise ERP, multi-tenant SaaS, and real-time systems.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / About</div>
            <div className="about-hero">
              <Reveal>
                <div>
                  <div className="hello">Hello, I&apos;m</div>
                  <h1>Safayat Hossen Alif</h1>
                  <p className="lead">
                    <strong>Lead Software Engineer</strong> with 3+ years building hospital ERP, SaaS platforms and
                    real-time web apps, from first idea to production.
                  </p>
                  <div className="about-actions">
                    <Link className="btn btn-primary" href="/contact">Get in Touch <Icon name="arrowUpRight" /></Link>
                    <Link className="btn btn-ghost" href="/projects">See My Work</Link>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="ah-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/profile-about.png" alt="Safayat Hossen Alif" />
                </div>
              </Reveal>
            </div>
            <div className="fact-grid">
              {[
                { k: "Role", v: "Lead Software Engineer" },
                { k: "Based in", v: "Dhaka, Bangladesh" },
                { k: "Experience", v: "3+ Years" },
                { k: "Focus", v: "Full-Stack · ERP · SaaS" },
              ].map((f, i) => (
                <Reveal key={f.k} delay={i * 60}>
                  <div className="fact">
                    <div className="k">{f.k}</div>
                    <div className="v">{f.v}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </header>

        <section className="sec">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">My Journey</div>
              <h2 className="sec-title">From implementation to engineering leadership</h2>
              <p className="sec-desc">From rolling out a hospital ERP on-site to leading product teams.</p>
            </Reveal>
            <div className="tl">
              {EXPERIENCE.map((e, i) => (
                <Reveal key={e.role + e.period} delay={i * 60}>
                  <div className="tl-item">
                    <div className="tl-top">
                      <div>
                        <span className="tl-role">{e.role}</span> · <span className="tl-co">{e.company}</span>
                      </div>
                      <span className="tl-period">{e.period}</span>
                    </div>
                    <div className="tl-meta">{e.meta}</div>
                    <ul className="tl-ul">
                      {e.points.slice(0, 3).map((p, j) => (
                        <li key={j}>{p}</li>
                      ))}
                    </ul>
                    <div className="tags" style={{ marginTop: 16 }}>
                      {e.tags.map((t) => (
                        <span className="tag" key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: "var(--tint2)" }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Education &amp; Certifications</div>
              <h2 className="sec-title">Learning foundation</h2>
            </Reveal>
            <div className="two-col">
              <Reveal>
                <div>
                  <div className="col-h"><Icon name="grad" /> Education</div>
                  {EDUCATION.map((e) => (
                    <div className="card edu-item" key={e.title}>
                      <div className="ei-top">
                        <h5>{e.title}</h5>
                        <span className="ei-when">{e.when}</span>
                      </div>
                      <div className="ei-sub">{e.sub}</div>
                      <div className="ei-score">{e.score}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={90}>
                <div>
                  <div className="col-h"><Icon name="award" /> Certifications &amp; Courses</div>
                  {CERTS.map((c) => (
                    <div className="card edu-item" key={c.title}>
                      <div className="ei-top">
                        <h5>{c.title}</h5>
                        <span className="ei-when">{c.when}</span>
                      </div>
                      <div className="ei-sub">{c.sub}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <div className="eyebrow">Tech stack</div>
                  <h2 className="sec-title">Tools I work with daily</h2>
                </div>
                <Link className="link-arrow" href="/tech">Full stack <Icon name="arrowUpRight" /></Link>
              </div>
            </Reveal>
          </div>
          <div style={{ marginTop: 34 }}>
            <TechMarquee rows={2} />
          </div>
        </section>

        <Reveal><Cta title="Ready to build with me?" text="I'm open to select engineering roles, freelance projects, and collaborations." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
