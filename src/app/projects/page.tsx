import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected production systems and products — from hospital-wide ERPs to consumer health platforms.",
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
              <p className="ph-desc">Production systems and products I&apos;ve designed and built — from hospital-wide ERPs to consumer health platforms. Each card opens a full case study with images and video.</p>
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
