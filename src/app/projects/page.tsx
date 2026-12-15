import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { GithubActivity } from "@/components/GithubActivity";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "SaaS platforms, client portals, hospital ERP and open-source projects I have led or built at Gigabit, Nextgen and on my own.",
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
              <p className="ph-desc">{PROJECTS.length} products I&apos;ve led or built — SaaS platforms and client portals at Gigabit, hospital systems at Nextgen, and open-source work of my own. Each card opens a case study with my role, the stack and the architecture.</p>
            </Reveal>
          </div>
        </header>
        <section className="sec" style={{ paddingTop: 36 }}>
          <div className="wrap">
            <ProjectsGrid />
          </div>
        </section>
        <section className="sec" style={{ background: "var(--tint2)" }}>
          <div className="wrap">
            <Reveal>
              <span className="sflair">on github</span>
              <div className="eyebrow">Activity</div>
              <h2 className="sec-title">Shipping every week</h2>
              <p className="sec-sub">Most of my work lives in private company repositories, so here are the numbers instead of the code. Client code, data and internal links stay private.</p>
            </Reveal>
            <Reveal delay={80}>
              <GithubActivity />
            </Reveal>
          </div>
        </section>
        <Reveal><Cta title="Want something like this built?" text="I'm available for enterprise systems, SaaS products, and real-time features." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
