import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { WorkProcess } from "@/components/WorkProcess";
import { Cta } from "@/components/Cta";
import { Scene } from "@/components/Scene";
import { Icon } from "@/components/icons";
import { MoreServices } from "@/components/MoreServices";
import { ServiceProof } from "@/components/ServiceProof";
import { getProject } from "@/data/projects";
import { MAIN_SERVICES, SERVICES_FULL, SERVICE_FAQ, SERVICE_GROUPS } from "@/data/site";
import { breadcrumbLd, faqLd, personLd, servicesLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({ ...PAGE_META.services, path: "/services", image: "services" });

const proofOf = (slugs: string[] = []) =>
  slugs.flatMap((slug) => {
    const p = getProject(slug);
    return p ? [{ slug, title: p.title }] : [];
  });

/** numbers run on from the main services through every group */
let next = MAIN_SERVICES.length + 1;
const GROUPS = SERVICE_GROUPS.map((g) => {
  const items = SERVICES_FULL.filter((s) => s.group === g.group).map((s) => ({ ...s, proof: proofOf(s.proof) }));
  const start = next;
  next += items.length;
  return { ...g, items, start };
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[...servicesLd, faqLd(SERVICE_FAQ), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Services</div>
            <Reveal>
              <div className="eyebrow" style={{ marginTop: 22 }}>Services</div>
              <h1 className="ph-title">What I can build for you</h1>
              <p className="ph-desc">AI agents, SaaS, custom software and SEO. Most services link to a project that shows the work.</p>
              <nav className="svx-jump" aria-label="Jump to a group of services">
                <a href="#main">Main services</a>
                {SERVICE_GROUPS.map((g) => (
                  <a key={g.id} href={`#${g.id}`}>{g.title}</a>
                ))}
              </nav>
            </Reveal>
          </div>
        </header>

        <section className="sec" id="main" style={{ paddingTop: 30 }}>
          <div className="wrap">
            <ol className="svx">
              {MAIN_SERVICES.map((s, i) => (
                <li key={s.id} id={s.id}>
                  <Reveal>
                    <div className="svx-row">
                      <div className="svx-art"><Scene kind={s.scene} /></div>
                      <div className="svx-copy">
                        <span className="svx-n">{String(i + 1).padStart(2, "0")}</span>
                        <h2 className="svx-t">{s.title}</h2>
                        <p className="svx-d">{s.desc}</p>
                        <ul className="svx-pts">
                          {s.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                        <ServiceProof items={proofOf(s.proof)} />
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {GROUPS.map((g) => (
          <section className="sec svx-group" id={g.id} key={g.id}>
            <div className="wrap">
              <Reveal>
                <div className="eyebrow">{g.eyebrow}</div>
                <h2 className="sec-title">{g.title}</h2>
              </Reveal>
              <MoreServices items={g.items} start={g.start} />
            </div>
          </section>
        ))}

        <section className="sec" style={{ background: "var(--tint2)" }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Work Process</div>
              <h2 className="sec-title">How a project runs</h2>
            </Reveal>
            <Reveal delay={80}><WorkProcess /></Reveal>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Questions</div>
              <h2 className="sec-title">Before we start</h2>
            </Reveal>
            <div className="qa">
              {SERVICE_FAQ.map((f) => (
                <details key={f.q} name="faq">
                  <summary><h3>{f.q}</h3><Icon name="chevronRight" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Reveal><Cta title="Need one of these built?" text="Tell me what you're working on and I'll tell you how I would build it." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
