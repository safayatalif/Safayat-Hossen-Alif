import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import { breadcrumbLd, personLd, projectListLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { HOME_PROJECTS, PROJECTS_SORTED, sxItems } from "@/data/projects";
import { Sx } from "@/components/Sx";

export const metadata: Metadata = pageMeta({ ...PAGE_META.projects, path: "/projects", image: "projects" });

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={[projectListLd(PROJECTS_SORTED), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Projects</div>
            <Reveal>
              <div className="eyebrow" style={{ marginTop: 22 }}>Projects</div>
              <h1 className="ph-title">Selected work</h1>
              <p className="ph-desc">Products that are live on the web today, hospital systems and open-source work. Swipe the wall, or pick one from the list.</p>
            </Reveal>
          </div>
          <Reveal delay={80}>
            <div className="wrap wrap-wide">
              <Sx kind="curve" items={sxItems(HOME_PROJECTS)} label="Project wall" delay={4000} />
            </div>
          </Reveal>
        </header>
        <section className="sec" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <ProjectsGrid />
          </div>
        </section>
        <Reveal><Cta title="Want something like this built?" text="I'm available for business systems, SaaS products and real-time features." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
