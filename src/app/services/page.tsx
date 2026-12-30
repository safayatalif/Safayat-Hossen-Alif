import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { WorkProcess } from "@/components/WorkProcess";
import { Cta } from "@/components/Cta";
import { Stage3D } from "@/components/Stage3D";
import { Icon } from "@/components/icons";
import { ServiceGroup } from "@/components/ServiceGroup";
import { getProject } from "@/data/projects";
import { SERVICE_FAQ, SERVICE_MAP } from "@/data/site";
import { breadcrumbLd, faqLd, personLd, servicesLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({ ...PAGE_META.services, path: "/services", image: "services" });

const proofOf = (slugs: string[] = []) =>
  slugs.flatMap((slug) => {
    const p = getProject(slug);
    return p ? [{ slug, title: p.title }] : [];
  });

const GROUPS = SERVICE_MAP.map((g) => ({ ...g, items: g.items.map((s) => ({ ...s, proof: proofOf(s.proof) })) }));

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
              <p className="ph-desc">Pick the job you need done. Most services link to a project that shows the work.</p>
            </Reveal>
            <nav className="sv-map" aria-label="Groups of services">
              {GROUPS.map((g, i) => (
                <a key={g.id} href={`#${g.id}`}>
                  <Stage3D kind={g.scene} mini />
                  <span className="sv-map-n">{String(i + 1).padStart(2, "0")}</span>
                  <b>{g.name}</b>
                </a>
              ))}
            </nav>
          </div>
        </header>

        {GROUPS.map((g, i) => <ServiceGroup key={g.id} g={g} n={i + 1} />)}

        <section className="sec">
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
