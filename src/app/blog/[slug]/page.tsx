import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Media } from "@/components/Media";
import { Icon } from "@/components/icons";
import { POSTS, getPost, type Block } from "@/data/posts";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return { title: "Article" };
  return pageMeta({ title: p.title, description: p.excerpt, path: `/blog/${slug}`, image: `post-${slug}` });
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "lead":
      return <p className="lead">{b.text}</p>;
    case "p":
      return <p>{b.text}</p>;
    case "h2":
      return <h2>{b.text}</h2>;
    case "quote":
      return <blockquote>{b.text}</blockquote>;
    case "ul":
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}><Icon name="check" /> {it}</li>
          ))}
        </ul>
      );
    case "embed":
      if (!b.media.src) return null; // add an image/video src in data/posts.ts to show it
      return (
        <div className="embed">
          <Media media={b.media} />
          {b.caption && <div className="cap">{b.caption}</div>}
        </div>
      );
    default:
      return null;
  }
}

export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const related = POSTS.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="read">
            <div className="crumb">
              <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / Article
            </div>
            <div className="art-head">
              <div className="eyebrow" style={{ justifyContent: "center" }}>{p.category}</div>
              <h1>{p.title}</h1>
              <div className="art-byline">
                <span className="ba">SA</span>
                <span>Safayat Hossen Alif</span>
                <span>·</span>
                <span>{p.date}</span>
                <span>·</span>
                <span>{p.read} read</span>
              </div>
            </div>
          </div>
          <div className="art-hero">
            {p.cover.kind === "image" && p.cover.src && (
              <div className="art-bg" style={{ backgroundImage: `url(${p.cover.src})` }} aria-hidden="true" />
            )}
            <Media media={p.cover} className="art-cover" art={{ title: p.title, tags: [p.category, p.read], sub: "Blog" }} />
          </div>
        </header>

        <article className="read prose">
          {p.content.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}
          <div className="art-tags">
            <span className="tag">{p.category}</span>
            <span className="tag">Engineering</span>
            <span className="tag">Safayat H. Alif</span>
          </div>
          <div className="card author-card">
            <span className="big-av">SA</span>
            <div>
              <h4>Safayat Hossen Alif</h4>
              <p>Software Engineer building enterprise ERP, multi-tenant SaaS, and real-time systems. Writing about what I learn shipping production software.</p>
            </div>
          </div>
        </article>

        <section className="sec">
          <div className="wrap">
            <h2 className="sec-title" style={{ fontSize: 30 }}>Related articles</h2>
            <div className="rel-grid">
              {related.map((r) => (
                <Link className="card bcard" key={r.slug} href={`/blog/${r.slug}`}>
                  <div className="bmedia">
                    <Media media={r.cover} art={{ title: r.title, tags: [r.category, r.read], sub: "Blog" }} />
                    <span className="barrow"><Icon name="arrowUpRight" /></span>
                  </div>
                  <div className="bbody">
                    <div className="bchips">
                      <span className="bchip">{r.category}</span>
                      <span className="bchip">{r.read}</span>
                    </div>
                    <h3>{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
