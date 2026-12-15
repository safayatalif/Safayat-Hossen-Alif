import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Tilt } from "@/components/Tilt";
import { TechSphere } from "@/components/TechSphere";
import { Icon } from "@/components/icons";
import { TECH, TECH_GROUPS } from "@/data/tech";
import { projectsByTech } from "@/data/projects";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: "The languages, frameworks, databases and tools I use in production — each with how I use it and the projects it powers.",
};

export default function TechPage() {
  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Tech</div>
            <div className="tech-hero">
              <Reveal>
                <div className="eyebrow" style={{ marginTop: 22 }}>Tech Stack</div>
                <h1 className="ph-title">The tools behind my work</h1>
                <p className="ph-desc">
                  {TECH.length} technologies I use to ship real products. Open any of them to see how I use it, the patterns I rely on and the projects it powers.
                </p>
              </Reveal>
              <Reveal delay={80}>
                <TechSphere />
              </Reveal>
            </div>
          </div>
        </header>

        {TECH_GROUPS.map((g) => {
          const list = TECH.filter((t) => t.group === g);
          if (!list.length) return null;
          return (
            <section className="sec tech-sec" key={g}>
              <div className="wrap">
                <Reveal>
                  <div className="eyebrow">{g}</div>
                </Reveal>
                <div className="tech-grid">
                  {list.map((t, i) => {
                    const count = projectsByTech(t.slug).length;
                    return (
                      <Reveal key={t.slug} delay={i * 40}>
                        <Tilt>
                          <Link className="card tcard" href={`/tech/${t.slug}`}>
                            <div className="tcard-top">
                              <span className="tmono">{t.mono}</span>
                              <span className="tlevel">{t.level}</span>
                            </div>
                            <h3>{t.name}</h3>
                            <p>{t.summary}</p>
                            <div className="tcard-foot">
                              <span>Since {t.since}</span>
                              <span>{count ? `${count} project${count > 1 ? "s" : ""}` : "Details"} <Icon name="arrowUpRight" /></span>
                            </div>
                          </Link>
                        </Tilt>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        <Reveal><Cta title="Need this stack on your team?" text="I lead teams that ship with these tools every day." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
