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
import { getTech } from "@/data/tech";
import { ArchDiagram } from "@/components/ArchDiagram";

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
  const techs = p.tech.map(getTech).filter((x): x is NonNullable<typeof x> => !!x);
  const gallery = p.gallery.filter((g) => g.src);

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
                  <div className="m"><div className="k">Organization</div><div className="v">{p.owner}</div></div>
                  <div className="m"><div className="k">My role</div><div className="v">{p.role}</div></div>
                  <div className="m"><div className="k">Year</div><div className="v">{p.year}</div></div>
                  {p.commits ? <div className="m"><div className="k">My commits</div><div className="v">{p.commits.toLocaleString("en-US")}</div></div> : null}
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Media media={p.cover} className="bigmedia" art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.owner }} />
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
                  {p.arch && (
                    <>
                      <h2>Architecture</h2>
                      <ArchDiagram layers={p.arch} />
                    </>
                  )}
                  {gallery.length > 0 && (
                    <>
                      <h2>Gallery</h2>
                      <div className="gallery">
                        {gallery.map((g, i) => (
                          <Media key={i} media={g} className={i === 0 ? "wide" : ""} alt={`${p.title} screenshot ${i + 1}`} />
                        ))}
                      </div>
                    </>
                  )}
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
                    {techs.map((t) => (
                      <Link className="tag tag-link" key={t.slug} href={`/tech/${t.slug}`}>{t.name}</Link>
                    ))}
                  </div>
                </div>
                {p.repo && (
                  <a className="btn btn-ghost" style={{ width: "100%", justifyContent: "center" }} href={p.repo} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" /> View on GitHub
                  </a>
                )}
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
