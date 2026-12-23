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
import { SERVICES_FULL, SERVICE_FAQ } from "@/data/site";
import { getProject } from "@/data/projects";
import { breadcrumbLd, faqLd, personLd, servicesLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({ ...PAGE_META.services, path: "/services", image: "services" });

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
              <h1 className="ph-title">Everything I can build for you</h1>
              <p className="ph-desc">From AI agents and automation to custom software, design and cloud. Where I can show the work, you will find a link to the project.</p>
              <nav className="svx-jump" aria-label="Jump to a service">
                {SERVICES_FULL.map((s) => (
                  <a key={s.id} href={`#${s.id}`}>{s.title}</a>
                ))}
              </nav>
            </Reveal>
          </div>
        </header>

        <section className="sec" style={{ paddingTop: 30 }}>
          <div className="wrap">
            <ol className="svx">
              {SERVICES_FULL.map((s, i) => (
                <li key={s.id} id={s.id}>
                  <Reveal>
                    <div className="svx-row">
                      <div className="svx-art"><Scene kind={s.scene} /></div>
                      <div className="svx-copy">
                        <span className="svx-n">{String(i + 1).padStart(2, "0")}</span>
                        <h2 className="svx-t">{s.title}</h2>
                        <p className="svx-d">{s.desc}</p>
                        <p className="svx-fit"><b>Good for:</b> {s.fit}</p>
                        <ul className="svx-pts">
                          {s.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                        {s.proof && (
                          <p className="svx-proof">
                            See it in
                            {s.proof.map(getProject).map((p) => p && <Link key={p.slug} href={`/projects/${p.slug}`}>{p.title}</Link>)}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec" style={{ background: "var(--tint2)" }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Work Process</div>
              <h2 className="sec-title">A clear path from idea to launch</h2>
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
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Reveal><Cta title="Need one of these built?" text="Tell me what you're working on and I'll map out how I can help." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
