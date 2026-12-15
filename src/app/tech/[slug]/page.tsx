import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Media } from "@/components/Media";
import { Tilt } from "@/components/Tilt";
import { Icon } from "@/components/icons";
import { TECH, getTech } from "@/data/tech";
import { projectsByTech } from "@/data/projects";

export function generateStaticParams() {
  return TECH.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTech(slug);
  return { title: t ? `${t.name} — Tech Stack` : "Tech", description: t?.summary };
}

export default async function TechDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTech(slug);
  if (!t) notFound();

  const projects = projectsByTech(t.slug);
  const related = t.related.map(getTech).filter((x): x is NonNullable<typeof x> => !!x);
  const idx = TECH.findIndex((x) => x.slug === slug);
  const next = TECH[(idx + 1) % TECH.length];

  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap detail-wrap">
            <div className="crumb">
              <Link href="/">Home</Link> / <Link href="/tech">Tech</Link> / {t.name}
            </div>
            <Reveal>
              <div className="tech-detail-hero">
                <div className="tcube" aria-hidden="true">
                  {["f", "b", "r", "l", "t", "d"].map((s) => (
                    <span key={s} className={`face ${s}`}>{t.mono}</span>
                  ))}
                </div>
                <div>
                  <div className="eyebrow">{t.group}</div>
                  <h1>{t.name}</h1>
                  <p className="lead">{t.summary}</p>
                  <div className="dmeta">
                    <div className="m"><div className="k">Using since</div><div className="v">{t.since}</div></div>
                    <div className="m"><div className="k">Level</div><div className="v">{t.level}</div></div>
                    <div className="m"><div className="k">Projects here</div><div className="v">{projects.length}</div></div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </header>

        <section className="sec" style={{ paddingTop: 40 }}>
          <div className="wrap detail-wrap">
            <div className="dbody">
              <Reveal>
                <div>
                  <h2>How I use it</h2>
                  <ul className="feat-list">
                    {t.how.map((h) => (
                      <li key={h}><Icon name="check" /> {h}</li>
                    ))}
                  </ul>
                  {t.patterns && (
                    <>
                      <h2>Patterns I rely on</h2>
                      <ul className="feat-list">
                        {t.patterns.map((h) => (
                          <li key={h}><Icon name="zap" /> {h}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {projects.length > 0 && (
                    <>
                      <h2>Projects built with {t.name}</h2>
                      <div className="tproj-grid">
                        {projects.map((p) => (
                          <Tilt key={p.slug}>
                            <Link className="card tproj" href={`/projects/${p.slug}`}>
                              <Media media={p.cover} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.owner }} />
                              <div className="tproj-b">
                                <div className="pcat">{p.owner} · {p.year}</div>
                                <h3>{p.title}</h3>
                                <span className="plink">View case study <Icon name="arrowUpRight" /></span>
                              </div>
                            </Link>
                          </Tilt>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </Reveal>
              <aside className="side">
                {related.length > 0 && (
                  <div className="card">
                    <h4>Works well with</h4>
                    <div className="tags">
                      {related.map((r) => (
                        <Link className="tag tag-link" key={r.slug} href={`/tech/${r.slug}`}>{r.name}</Link>
                      ))}
                    </div>
                  </div>
                )}
                <Link className="btn btn-ghost" style={{ width: "100%", justifyContent: "center" }} href="/tech">
                  All technologies <Icon name="arrowRight" />
                </Link>
              </aside>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap detail-wrap">
            <Link className="card nextproj" href={`/tech/${next.slug}`}>
              <div>
                <div className="nl">Next technology →</div>
                <h3>{next.name}</h3>
              </div>
              <span className="btn btn-ghost">Open <Icon name="arrowUpRight" /></span>
            </Link>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
