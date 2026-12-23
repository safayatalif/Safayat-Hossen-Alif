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
import { Scene } from "@/components/Scene";
import { EXPERIENCE, EDUCATION, CERTS } from "@/data/site";
import { LIVE_COUNT } from "@/data/projects";
import { CoreStack } from "@/components/CoreStack";

export const metadata: Metadata = pageMeta({ ...PAGE_META.about, path: "/about", image: "about" });

export default function AboutPage() {
  const facts = [
    { v: "3+", l: "Years shipping" },
    { v: String(LIVE_COUNT), l: "Live products" },
    { v: "5", l: "Hospitals on my ERP" },
    { v: "4", l: "Certificates & courses" },
  ];
  const drives = [
    { kind: "agent" as const, t: "Let agents do the busywork", d: "I build AI agents and automations that answer, sort and follow up, so people spend time on real work." },
    { kind: "deploy" as const, t: "Ship, then keep shipping", d: "Small releases, reviewed pull requests and CI/CD, from the first commit to production." },
    { kind: "hospital" as const, t: "Software people rely on", d: "Hospital ERP taught me that uptime and clear screens matter more than clever code." },
  ];
  return (
    <>
      <JsonLd data={[{ "@type": "ProfilePage", mainEntity: { "@id": personLd["@id"] } }, breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead ab-head">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / About</div>
            <div className="about-hero ab-hero">
              <Reveal>
                <div>
                  <div className="hello">Hello, I&apos;m</div>
                  <h1 className="ab-name">
                    <span>Safayat</span> <span>Hossen</span> <span className="ac">Alif</span>
                  </h1>
                  <p className="lead">
                    <strong>Software Engineer</strong> in Dhaka. I build AI agents, automation, SaaS products and
                    hospital ERP, and I take them from first idea to production.
                  </p>
                  <div className="ab-now">
                    <span className="livedot" /> Now: building products at Gigabit
                  </div>
                  <div className="about-actions">
                    <Link className="btn btn-primary" href="/contact">Get in Touch <Icon name="arrowUpRight" /></Link>
                    <Link className="btn btn-ghost" href="/projects">See My Work</Link>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="ah-photo ab-photo">
                  <i className="ab-orbit o1" aria-hidden="true" />
                  <i className="ab-orbit o2" aria-hidden="true" />
                  <i className="ab-blob" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/profile-about-cut.webp" width={941} height={1290} fetchPriority="high" alt="Safayat Hossen Alif" />
                  <span className="ab-tag t1" aria-hidden="true"><Icon name="check" /> 24/24 tests</span>
                  <span className="ab-tag t2" aria-hidden="true"><span className="livedot" /> deployed</span>
                </div>
              </Reveal>
            </div>
            <div className="ab-stats">
              {facts.map((f, i) => (
                <Reveal key={f.l} delay={i * 70}>
                  <div className="ab-stat">
                    <b>{f.v}</b>
                    <span>{f.l}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </header>

        <section className="sec ab-drives">
          <div className="wrap">
            <Reveal>
              <span className="sflair">what drives me</span>
              <div className="eyebrow">How I work</div>
              <h2 className="sec-title">Three things I care about</h2>
            </Reveal>
            <ol className="ab-drv">
              {drives.map((d, i) => (
                <Reveal key={d.t} delay={i * 90}>
                  <li className="ab-drv-i">
                    <div className="ab-drv-art"><Scene kind={d.kind} /></div>
                    <div className="ab-drv-c">
                      <span className="ab-drv-n">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{d.t}</h3>
                      <p>{d.d}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec ab-xp-sec">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <span className="sflair">my journey</span>
                  <div className="eyebrow">Experience</div>
                  <h2 className="sec-title">From hospital rollouts to shipping products</h2>
                  <p className="sec-desc">I started on site, rolling out a hospital ERP and training the staff who use it. Then I moved into building that kind of software, and today I lead product delivery at Gigabit.</p>
                </div>
                <Link className="link-arrow" href="/experience">Full timeline <Icon name="arrowUpRight" /></Link>
              </div>
            </Reveal>
            <Link className="ab-xp" href="/experience">
              <i className="ab-xp-rail" aria-hidden="true"><i /></i>
              {[...EXPERIENCE].reverse().map((e, i) => (
                <span className="ab-xp-i" key={e.role + e.period} style={{ ["--i" as string]: i }}>
                  <span className="ab-xp-dot" aria-hidden="true" />
                  <em>{e.period.split(" — ")[0]}</em>
                  <b>{e.role}</b>
                  <span>{e.company}</span>
                </span>
              ))}
            </Link>
            <div className="ab-edu-mini">
              {EDUCATION.map((e) => (
                <span key={e.title}><Icon name="grad" /> {e.title} · {e.sub.split(" · ")[0]}</span>
              ))}
              <span><Icon name="award" /> {CERTS.length} certificates</span>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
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
            <div style={{ marginTop: 34 }}>
              <CoreStack />
            </div>
          </div>
        </section>

        <Reveal><Cta title="Ready to build with me?" text="I'm open to select engineering roles, freelance projects, and collaborations." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
