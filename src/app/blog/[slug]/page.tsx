import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ArticleBody, Rich } from "@/components/ArticleBody";
import { CoverArt } from "@/components/CoverArt";
import { JsonLd } from "@/components/JsonLd";
import { Listen } from "@/components/Listen";
import { PostRow } from "@/components/PostRow";
import { Toc } from "@/components/Toc";
import { Icon } from "@/components/icons";
import { POSTS, getPost, relatedPosts } from "@/data/posts";
import { breadcrumbLd, faqLd, personLd, postLd, websiteLd } from "@/data/schema";
import { pageMeta } from "@/data/seo";
import { plain } from "@/lib/article";
import "../../article.css";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return { title: "Article" };
  return {
    ...pageMeta({
      title: p.metaTitle,
      description: p.metaDescription,
      path: `/blog/${slug}`,
      image: `post-${slug}`,
      markdown: true,
      article: { publishedTime: p.published, modifiedTime: p.updated, tags: p.keywords },
    }),
    keywords: p.keywords,
  };
}

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const toc = [
    ...p.content.flatMap((b) => (b.t === "h2" ? [{ id: b.id, text: plain(b.text) }] : [])),
    { id: "common-questions", text: "Common questions" },
  ];

  return (
    <>
      <JsonLd
        data={[
          postLd(p),
          faqLd(p.faq),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.metaTitle, path: `/blog/${p.slug}` }]),
          personLd,
          websiteLd,
        ]}
      />
      <Nav />
      <main className="article">
        <div className="readbar" aria-hidden="true"><i /></div>
        <header className="pagehead">
          <div className="wrap">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {p.category}
            </nav>
            <div className="a-head">
              <div>
                <h1>{p.title}</h1>
                <p className="a-ex">{p.excerpt}</p>
                <div className="a-by">
                  <span>By <Link href="/about" rel="author">Safayat Hossen Alif</Link></span>
                  <span><time dateTime={p.published}>{p.date}</time></span>
                  <span>Updated <time dateTime={p.updated}>{longDate(p.updated)}</time></span>
                  <span>{p.read} read</span>
                </div>
              </div>
              <div className="a-art">
                <div aria-hidden="true"><CoverArt title={p.title} tags={[p.category, p.read]} /></div>
                <Listen key={p.slug} />
              </div>
            </div>
          </div>
        </header>

        <div className="wrap a-grid">
          <aside className="a-side"><Toc items={toc} /></aside>
          <article className="prose">
            <section className="a-answer" aria-labelledby="short-answer">
              <h2 id="short-answer">Short answer</h2>
              <p>{p.answer}</p>
            </section>

            <ArticleBody blocks={p.content} />

            <section className="a-faq">
              <h2 id="common-questions">Common questions</h2>
              {p.faq.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>

            {p.sources.length > 0 && (
              <section className="a-src">
                <h2 id="sources">Sources</h2>
                <ol>
                  {p.sources.map((s) => (
                    <li key={s.url}><Rich text={`[${s.title}](${s.url})`} /></li>
                  ))}
                </ol>
              </section>
            )}

            <div className="a-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/safayat-hossen-alif-portrait.webp" alt="Safayat Hossen Alif, the author" width={1170} height={1184} loading="lazy" />
              <div>
                <p className="a-author-n">Safayat Hossen Alif</p>
                <p>Software Engineer in Dhaka. I build AI agents, multi-tenant SaaS and hospital ERP, and I write about the problems I meet on the way.</p>
                <Link className="link-arrow" href="/about">More about me <Icon name="arrowUpRight" /></Link>
              </div>
            </div>
          </article>
        </div>

        <section className="sec">
          <div className="wrap">
            <h2 className="sec-title a-rel-t">Read next</h2>
            <div className="posts posts-3">
              {relatedPosts(p).map((r) => <PostRow key={r.slug} p={r} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
