import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Media } from "@/components/Media";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/icons";
import { PROJECTS, getProject } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? p.title : "Project", description: p?.excerpt };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap detail-wrap">
            <div className="crumb">
              <Link href="/">Home</Link> / <Link href="/projects">Projects</Link> / {p.title}
            </div>
            <Reveal>
              <div className="dhero">
                <div className="eyebrow">{p.cat}</div>
                <h1>{p.title}</h1>
                <p className="lead">{p.excerpt}</p>
                <div className="dmeta">
                  {p.info.slice(0, 4).map((m) => (
                    <div className="m" key={m.k}>
                      <div className="k">{m.k}</div>
                      <div className="v">{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Media media={p.cover} className="bigmedia" dual note="16:9 hero media · replace in code" />
            </Reveal>
          </div>
        </header>

        <section className="sec" style={{ paddingTop: 50 }}>
          <div className="wrap detail-wrap">
            <div className="dbody">
              <Reveal>
                <div>
                  <h2>Overview</h2>
                  {p.overview.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                  {p.challenge && (
                    <>
                      <h2>The Challenge</h2>
                      <p>{p.challenge}</p>
                    </>
                  )}
                  <h2>What I Built</h2>
                  <ul className="feat-list">
                    {p.features.map((f) => (
                      <li key={f}><Icon name="check" /> {f}</li>
                    ))}
                  </ul>
                  <h2>Gallery</h2>
                  <div className="gallery">
                    {p.gallery.map((g, i) => (
                      <Media key={i} media={g} className={i === 0 ? "wide" : ""} note="replace in code" />
                    ))}
                  </div>
                  {p.impact && (
                    <>
                      <h2>Impact</h2>
                      <p>{p.impact}</p>
                    </>
                  )}
                </div>
              </Reveal>
              <aside className="side">
                <div className="card">
                  <h4>Project Info</h4>
                  {p.info.map((m) => (
                    <div className="row" key={m.k}>
                      <span className="rk">{m.k}</span>
                      <span className="rv">{m.v}</span>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <h4>Tech Stack</h4>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                {p.link && (
                  <a className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} href={p.link} target="_blank" rel="noopener noreferrer">
                    Visit Live Site <Icon name="arrowUpRight" />
                  </a>
                )}
              </aside>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap detail-wrap">
            <Link className="card nextproj" href={`/projects/${next.slug}`}>
              <div>
                <div className="nl">Next Project →</div>
                <h3>{next.title}</h3>
              </div>
              <span className="btn btn-ghost">View Case Study <Icon name="arrowUpRight" /></span>
            </Link>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
