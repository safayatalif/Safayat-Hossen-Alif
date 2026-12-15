import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { LIVE_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Live SaaS products, portals, websites, hospital ERP and open-source projects I have built.",
};

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Projects</div>
            <Reveal>
              <div className="eyebrow" style={{ marginTop: 22 }}>Projects</div>
              <h1 className="ph-title">Selected work</h1>
              <p className="ph-desc">{LIVE_PROJECTS.length} products live on the web today, plus hospital systems and open-source work. Tap a card for details or open the live site.</p>
            </Reveal>
          </div>
        </header>
        <section className="sec" style={{ paddingTop: 36 }}>
          <div className="wrap">
            <ProjectsGrid />
          </div>
        </section>
        <Reveal><Cta title="Want something like this built?" text="I'm available for enterprise systems, SaaS products, and real-time features." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
