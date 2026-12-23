import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { PostRow } from "@/components/PostRow";
import { POSTS } from "@/data/posts";
import { PAGE_META } from "@/data/meta";
import { breadcrumbLd, personLd, websiteLd } from "@/data/schema";
import { SITE_URL, pageMeta } from "@/data/seo";

export const metadata: Metadata = pageMeta({ ...PAGE_META.blog, path: "/blog", image: "blog" });

export default function BlogPage() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Blog",
            "@id": `${SITE_URL}/blog#blog`,
            url: `${SITE_URL}/blog`,
            name: "Field notes and insights",
            description: PAGE_META.blog.description,
            author: { "@id": personLd["@id"] },
            blogPost: POSTS.map((p) => ({ "@id": `${SITE_URL}/blog/${p.slug}#article`, "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}` })),
          },
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
          personLd,
          websiteLd,
        ]}
      />
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Blog</div>
            <Reveal>
              <div className="eyebrow" style={{ marginTop: 22 }}>Blog</div>
              <h1 className="ph-title">Field notes &amp; insights</h1>
              <p className="ph-desc">Practical guides on AI agents, multi-tenant SaaS, real-time systems and databases, with working code and checked sources.</p>
            </Reveal>
          </div>
        </header>
        <section className="sec" style={{ paddingTop: 36 }}>
          <div className="wrap">
            <Reveal><PostRow p={first} big /></Reveal>
            <div className="posts posts-2">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 2) * 70}><PostRow p={p} /></Reveal>
              ))}
            </div>
          </div>
        </section>
        <Cta title="Like what you read?" text="Tell me about the system you are building, or send me a question about one of these articles." />
      </main>
      <Footer />
    </>
  );
}
