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
import { CoverArt } from "@/components/CoverArt";
import { CoreStack } from "@/components/CoreStack";
import { ProjectIdea, ProjectNext, ProjectRoute, ProjectStage } from "@/components/ProjectParts";
import { ProjectTour } from "@/components/ProjectTour";
import { ModuleTower } from "@/components/ModuleTower";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/icons";
import { PROJECTS, getProject, hostOf, fullShotOf, builtAt, orgLabel } from "@/data/projects";
import { DETAILS } from "@/data/details";
import { postsAbout } from "@/data/posts";
import { SERVICES_FULL } from "@/data/site";
import { layersOf } from "@/data/tech";
import "../../project.css";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project" };
  const m = PROJECT_META[slug] ?? { title: `${p.title}: ${p.cat}`, description: p.excerpt };
  return pageMeta({ ...m, path: `/projects/${slug}`, image: `project-${slug}`, markdown: true });
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const d = DETAILS[slug];
  const next = PROJECTS[(PROJECTS.findIndex((x) => x.slug === slug) + 1) % PROJECTS.length];
  const full = fullShotOf(p);
  const main = full ?? p.cover.src ?? d.shots[0]?.src;
  const sides = d.shots.filter((x) => x.src !== main).slice(0, 2);
  const host = p.link ? hostOf(p.link) : p.title;
  const team = builtAt(p) === "Rizqara";
  const layers = layersOf(p.tech);
  const stack = p.tech.length > 2 && layers.length > 1;
  const nextShot = next.cover.src ? next.cover : DETAILS[next.slug].shots[0];
  const services = SERVICES_FULL.filter((s) => s.proof?.includes(slug));
  const articles = postsAbout(slug);
  const facts = [
    { k: "My role", v: p.role },
    { k: "Year", v: p.year },
  ].filter((f) => f.v);

  return (
    <>
      <JsonLd
        data={[
          projectLd(p, PROJECT_META[slug]?.description ?? p.excerpt, d.what),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]),
          personLd,
          websiteLd,
        ]}
      />
      <Nav />
      <main className="pj">
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb">
              <Link href="/">Home</Link> / <Link href="/projects">Projects</Link> / {p.title}
            </div>
            <Reveal>
              <div className="pj-head">
                <div>
                  <div className="pj-top"><span className="eyebrow">{p.cat}</span>{orgLabel(p) && <span className="gb-tag gb-tag-soft">{orgLabel(p)}</span>}</div>
                  <h1>{p.title}</h1>
                  <p className="lead">{p.excerpt}</p>
                  <div className="pj-acts">
                    {p.link && (
                      <a className="btn btn-primary" href={p.link} target="_blank" rel="noopener noreferrer">
                        {p.live ? "Visit live site" : "Open the site"} <Icon name="arrowUpRight" />
                      </a>
                    )}
                    {p.repo && (
                      <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noopener noreferrer">
                        <Icon name="github" /> Source code
                      </a>
                    )}
                  </div>
                </div>
                <dl className="pj-facts">
                  {facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
                  {p.link && (
                    <div>
                      <dt>{p.live ? "Live at" : "Online at"}</dt>
                      <dd><a href={p.link} target="_blank" rel="noopener noreferrer">{host}</a></dd>
                    </div>
                  )}
                </dl>
              </div>
            </Reveal>
          </div>
          <Reveal delay={80}>
            <div className="wrap">
              <ProjectStage host={host} alt={p.cover.alt ?? d.shots[0]?.alt ?? p.title} main={main} tall={!!full} sides={sides} art={<CoverArt title={p.title} tags={p.tags.slice(0, 3)} sub={p.cat} />} />
            </div>
          </Reveal>
        </header>

        <ProjectIdea title={p.title} go={d.go} what={d.what} who={d.who} problem={d.problem} />
        <ProjectRoute go={d.go} title={d.route} steps={d.steps} />

        <section className="sec pj-tour-sec" id="inside">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Inside</div>
              <h2 className="sec-title">{d.modules ? "Every department, every module" : "What you find in it"}</h2>
            </Reveal>
            {d.modules ? (
              <ModuleTower items={d.modules} />
            ) : d.shots.length > 1 ? (
              <ProjectTour host={host} link={p.link} items={d.inside} shots={d.shots} />
            ) : (
              <ol className="pj-lines">
                {d.inside.map((x, i) => (
                  <li key={x.t}>
                    <Reveal delay={(i % 2) * 90}>
                      <span className="pj-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{x.t}</h3>
                      <p>{x.d}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        <section className="sec">
          <div className={`wrap pj-mine${stack ? "" : " solo"}`}>
            <Reveal>
              <div className="eyebrow">{team ? "Our part" : "My part"}</div>
              <h2 className="sec-title">{team ? "What we built" : "What I did"}</h2>
              <p className="pj-mine-d">{d.mine}</p>
              <ul className="pj-did">
                {p.features.map((f, i) => (
                  <li key={f} style={{ ["--i" as string]: i }}><Icon name="check" /> {f}</li>
                ))}
              </ul>
              {services.length > 0 && (
                <p className="svx-proof">
                  Services behind it
                  {services.map((s) => <Link key={s.id} href={`/services#${s.id}`}>{s.title}</Link>)}
                </p>
              )}
              {articles.length > 0 && (
                <p className="svx-proof">
                  I wrote about it in
                  {articles.map((a) => <Link key={a.slug} href={`/blog/${a.slug}`}>{a.title}</Link>)}
                </p>
              )}
            </Reveal>
            {stack && <CoreStack layers={layers} />}
          </div>
        </section>

        <ProjectNext slug={next.slug} title={next.title} cat={next.cat} img={nextShot?.src} alt={nextShot?.alt ?? next.title} host={next.link ? hostOf(next.link) : next.title} />

        <Reveal><Cta /></Reveal>
      </main>
      <Footer />
    </>
  );
}
