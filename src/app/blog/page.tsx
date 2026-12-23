import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Media } from "@/components/Media";
import { Icon } from "@/components/icons";
import { POSTS } from "@/data/posts";

export const metadata: Metadata = pageMeta({
  title: "Blog",
  description: "Writing on architecture, real-time engineering, databases, and shipping enterprise software.",
  path: "/blog",
  image: "blog",
});

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Blog</div>
            <Reveal>
              <div className="eyebrow" style={{ marginTop: 22 }}>Blog</div>
              <h1 className="ph-title">Field notes &amp; insights</h1>
              <p className="ph-desc">Writing about the systems I build — architecture, real-time engineering, databases, and lessons from shipping enterprise software.</p>
            </Reveal>
          </div>
        </header>
        <section className="sec" style={{ paddingTop: 36 }}>
          <div className="wrap">
            <div className="blog-grid">
              {POSTS.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 70}>
                  <Link className="card bcard" href={`/blog/${p.slug}`}>
                    <div className="bmedia">
                      <Media media={p.cover} art={{ title: p.title, tags: [p.category, p.read], sub: "Blog" }} />
                      <span className="barrow"><Icon name="arrowUpRight" /></span>
                    </div>
                    <div className="bbody">
                      <div className="bchips">
                        <span className="bchip">{p.category}</span>
                        <span className="bchip">{p.read}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <div className="bauthor">
                        <span className="ba">SA</span>
                        <div>
                          <div className="bn">Safayat H. Alif</div>
                          <div className="bd">{p.date}</div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Cta title="Like what you read?" text="Let's talk about building your next system — or just trade notes on architecture." />
      </main>
      <Footer />
    </>
  );
}
