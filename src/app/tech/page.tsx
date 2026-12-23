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
import { TechSphere } from "@/components/TechSphere";
import { TechMarquee } from "@/components/TechMarquee";
import { TechGrid } from "@/components/TechGrid";
import { TECH } from "@/data/tech";

export const metadata: Metadata = pageMeta({ ...PAGE_META.tech, path: "/tech", image: "tech" });

export default function TechPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tech", path: "/tech" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Tech</div>
            <div className="tech-hero">
              <Reveal>
                <div className="eyebrow" style={{ marginTop: 22 }}>Tech stack</div>
                <h1 className="ph-title">Tools I build with</h1>
                <p className="ph-desc">{TECH.length} languages, frameworks and tools I have worked with. Move your mouse over the sphere to steer it.</p>
              </Reveal>
              <Reveal delay={80}>
                <TechSphere />
              </Reveal>
            </div>
          </div>
        </header>
        <section className="sec tech-marq-sec">
          <div className="wrap">
            <div className="tmq-card">
              <TechMarquee rows={3} />
            </div>
          </div>
        </section>
        <section className="sec" style={{ paddingTop: 10 }}>
          <div className="wrap">
            <TechGrid />
          </div>
        </section>
        <Reveal><Cta title="Need this stack on your product?" text="I'm available for SaaS products, portals and real-time features." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
