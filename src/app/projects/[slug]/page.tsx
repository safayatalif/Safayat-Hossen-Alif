import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import { PROJECT_META } from "@/data/meta";
import { breadcrumbLd, personLd, projectLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Media } from "@/components/Media";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/icons";
import { TechLogo } from "@/components/TechLogo";
import { PROJECTS, getProject, hostOf, fullShotOf, builtAt, orgLabel } from "@/data/projects";
import { getTech } from "@/data/tech";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project" };
  const m = PROJECT_META[slug] ?? { title: `${p.title}: ${p.cat}`, description: p.excerpt };
  return pageMeta({ ...m, path: `/projects/${slug}`, image: `project-${slug}` });
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const techs = p.tech.map(getTech).filter((x): x is NonNullable<typeof x> => !!x);
  const gallery = p.gallery.filter((g) => g.src);
  const full = fullShotOf(p);
  const shot = full ?? p.cover.src;
  const host = p.link ? hostOf(p.link) : p.title;

  return (
    <>
      <JsonLd
        data={[
          projectLd(p, PROJECT_META[slug]?.description ?? p.excerpt),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]),
          personLd,
          websiteLd,
        ]}
      />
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
                {orgLabel(p) && <span className="gb-tag gb-tag-soft dh-gb">{orgLabel(p)}</span>}
                <h1>{p.title}</h1>
                <p className="lead">{p.excerpt}</p>
                <div className="dmeta">
                  <div className="m"><div className="k">My role</div><div className="v">{p.role}</div></div>
                  {p.year && <div className="m"><div className="k">Year</div><div className="v">{p.year}</div></div>}
                  {builtAt(p) && <div className="m"><div className="k">Built at</div><div className="v">{builtAt(p)}</div></div>}
                  {p.link && (
                    <div className="m">
                      <div className="k">{p.live ? "Live at" : "Link"}</div>
                      <a className="v vlink" href={p.link} target="_blank" rel="noopener noreferrer">{hostOf(p.link)} <Icon name="externalLink" /></a>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              {shot ? (
                <div className={`dstage${full ? " has-full" : ""}`}>
                  <div className="fs-frame">
                    <div className="fs-bar">
                      <i /><i /><i />
                      <span className="fs-url">{host}</span>
                      {full && <em className="fs-hint">Hover or swipe to scroll</em>}
                    </div>
                    <div className={`fs-view${full ? " scrolls" : ""}`} tabIndex={full ? 0 : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={shot} alt={`${p.title} ${full ? "full home page" : "home page"}`} />
                    </div>
                  </div>
                  {full && (
                    <div className="fs-stack" aria-hidden="true">
                      <figure className="fs-slice s1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={full} alt="" style={{ objectPosition: "50% 30%" }} />
                      </figure>
                      <figure className="fs-slice s2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={full} alt="" style={{ objectPosition: "50% 62%" }} />
                      </figure>
                      <figure className="fs-slice s3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={full} alt="" style={{ objectPosition: "50% 96%" }} />
                      </figure>
                    </div>
                  )}
                </div>
              ) : (
                <div className="dshot2">
                  <div className="dshot2-in">
                    <Media media={p.cover} alt={`${p.title} home page`} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.cat }} />
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </header>

        <section className="sec" style={{ paddingTop: 50 }}>
          <div className="wrap detail-wrap">
            <div className="dbody">
              <Reveal>
                <div>
                  <h2>Overview</h2>
                  <p>{p.overview}</p>
                  <h2>What I built</h2>
                  <ul className="feat-list feat-anim">
                    {p.features.map((f, i) => (
                      <li key={f} style={{ ["--i" as string]: i }}><Icon name="check" /> {f}</li>
                    ))}
                  </ul>
                  {full && (
                    <>
                      <h2>Inside the site</h2>
                      <div className="dscreens">
                        {[14, 40, 70, 88].map((y, i) => (
                          <figure key={y} className={`dsc dsc${i + 1}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={full} alt={`${p.title} section ${i + 1}`} loading="lazy" style={{ objectPosition: `50% ${y}%` }} />
                          </figure>
                        ))}
                      </div>
                    </>
                  )}
                  {gallery.length > 0 && (
                    <div className="gallery">
                      {gallery.map((g, i) => (
                        <Media key={i} media={g} alt={`${p.title} screenshot ${i + 1}`} />
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
              <aside className="side">
                {techs.length > 0 && <div className="side-tech">
                  <h4>Built with</h4>
                  <div className="dtech">
                    {techs.map((t) => (
                      <Link className="dtech-i" key={t.slug} href={`/tech#${t.slug}`} title={t.name}>
                        <TechLogo slug={t.slug} name={t.name} />
                        <span>{t.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>}
                {p.link && (
                  <a className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} href={p.link} target="_blank" rel="noopener noreferrer">
                    Visit live site <Icon name="arrowUpRight" />
                  </a>
                )}
                {p.repo && (
                  <a className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", marginTop: 12 }} href={p.repo} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" /> Source code
                  </a>
                )}
              </aside>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap detail-wrap">
            <Link className="nextproj nextproj2" href={`/projects/${next.slug}`}>
              <div>
                <div className="nl">Next project →</div>
                <h3>{next.title}</h3>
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
