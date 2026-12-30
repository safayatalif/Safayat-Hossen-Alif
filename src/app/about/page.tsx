import type { Metadata } from "next";
import { SITE_URL, pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import { breadcrumbLd, personLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/icons";
import { Stage3D } from "@/components/Stage3D";
import { EXPERIENCE, EDUCATION, CERTS } from "@/data/site";
import { CoreStack } from "@/components/CoreStack";
import { H360_MODULES } from "@/data/h360";

export const metadata: Metadata = pageMeta({ ...PAGE_META.about, path: "/about", image: "about" });

export default function AboutPage() {
  const facts = [
    { v: "3+", l: "Years shipping" },
    { v: String(H360_MODULES), l: "Hospital ERP modules" },
    { v: "4", l: "Certificates & courses" },
  ];
  const drives = [
    { kind: "agent" as const, t: "Agents for repetitive work", d: "I build AI agents and automations that answer, sort and follow up. A person still approves anything that is hard to undo." },
    { kind: "serp" as const, t: "Pages people can find", d: "Search titles, structured data and speed are part of the build, not something added after launch." },
    { kind: "hospital" as const, t: "Uptime and clear screens", d: "Training hospital staff on their new system taught me that these two matter more than clever code." },
  ];
  return (
    <>
      <JsonLd data={[{ "@type": "ProfilePage", url: `${SITE_URL}/about`, name: PAGE_META.about.title, mainEntity: { "@id": personLd["@id"] } }, breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]), personLd, websiteLd]} />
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
                    <strong>Software Engineer</strong> in Dhaka. I build AI agents, SaaS products and custom software,
                    and websites that Google and AI assistants can read.
                  </p>
                  <div className="ab-now">
                    <b>Now</b> Building products at Gigabit and Gigaverse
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
                  <img src="/profile-about-cut.webp" width={941} height={1290} fetchPriority="high" alt="Portrait of Safayat Hossen Alif, Software Engineer in Dhaka" />
                  <span className="ab-tag t1" aria-hidden="true"><Icon name="check" /> 24/24 tests</span>
                  <span className="ab-tag t2" aria-hidden="true"><Icon name="rocket" /> deployed</span>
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
              <div className="eyebrow">How I work</div>
              <h2 className="sec-title">Three things I care about</h2>
            </Reveal>
            <ol className="ab-drv">
              {drives.map((d, i) => (
                <Reveal key={d.t} delay={i * 90}>
                  <li className="ab-drv-i">
                    <div className="ab-drv-art"><Stage3D kind={d.kind} /></div>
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
                  <div className="eyebrow">Experience</div>
                  <h2 className="sec-title">From hospital rollouts to product work</h2>
                  <p className="sec-desc">For about 20 months I worked on hospital software at multiple hospitals: I took requirements, developed modules, rolled the system out, trained the staff and gave IT services. I know every module of a hospital ERP, from registration to HR. Today I lead product delivery.</p>
                </div>
                <Link className="link-arrow" href="/experience">Full timeline <Icon name="arrowUpRight" /></Link>
              </div>
            </Reveal>
            <Link className="ab-xp" href="/experience">
              <i className="ab-xp-rail" aria-hidden="true"><i /></i>
              {[...EXPERIENCE].reverse().map((e, i) => (
                <span className="ab-xp-i" key={e.role + e.period} style={{ ["--i" as string]: i }}>
                  <span className="ab-xp-dot" aria-hidden="true" />
                  <em>{e.period.split(" – ")[0]}</em>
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

        <Reveal><Cta title="Have something to build?" text="I'm open to engineering roles, freelance projects and collaborations." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
