import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TechBackground } from "@/components/TechBackground";
import { TechBand } from "@/components/TechBand";
import { Sx } from "@/components/Sx";
import { WorkProcess } from "@/components/WorkProcess";
import { FocusShowcase } from "@/components/FocusShowcase";
import { Reveal } from "@/components/Reveal";
import { Media } from "@/components/Media";
import { Cta } from "@/components/Cta";
import { Hero3DBack, Hero3DFront } from "@/components/Hero3D";
import { HOME_PROJECTS, LIVE_PROJECTS, sxItems } from "@/data/projects";
import { Icon } from "@/components/icons";
import { SERVICES, STATS } from "@/data/site";
import { Toon } from "@/components/Toon";
import { ToonFlip } from "@/components/ToonFlip";
import { Bot } from "@/components/Bot";
import { POSTS } from "@/data/posts";

export default function HomePage() {
  const heroStats = STATS.slice(0, 3);
  const posts = POSTS.slice(0, 3);
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <header className="hero">
          <TechBackground />
          <svg className="biggraphic" style={{ right: -40, top: 60, width: 340, height: 280, animation: "driftB 20s ease-in-out infinite" }} viewBox="0 0 240 200" aria-hidden="true">
            <rect x="20" y="20" width="200" height="130" rx="8" />
            <path d="M20 44h200M40 90l20 16-20 16M80 122h40M90 150v18M150 150v18M70 168h100" />
          </svg>
          <div className="wrap">
            <div className="hero-top">
              <span className="eyebrow">Software Engineer · Full-Stack</span>
              <span className="r">
                <span className="livedot" aria-hidden="true" /> Available for work
              </span>
            </div>
            <div className="hero-stage">
              <div className="hero-word" aria-hidden="true">PORTFOLIO</div>
              <div className="hero-circle" aria-hidden="true" />
              <div className="hero-chip chip-a">
                <div className="n">3+</div>
                <div className="l">Years</div>
              </div>
              <div className="hero-chip chip-b">
                <div className="n">L2→Lead</div>
                <div className="l">Promoted</div>
              </div>
              <div className="hero-photo">
                <Hero3DBack />
                <Toon className="hero-toon" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="hero-real" src="/profile-hero.png" alt="Safayat Hossen Alif" />
                <Hero3DFront />
                <ToonFlip />
              </div>
              <div className="hero-l">
                <div className="hello">Hello, I&apos;m</div>
                <h1>Safayat Hossen Alif</h1>
                <div className="role">Lead Software Engineer</div>
                <p className="d">I build AI agents, SaaS platforms and hospital ERP, from the first idea to production.</p>
                <div className="hero-stack" aria-label="Main stack">
                  {["Next.js", "NestJS", "PostgreSQL", "AI agents"].map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="acts">
                  <Link className="btn btn-primary" href="/projects">
                    View Projects <Icon name="arrowUpRight" />
                  </Link>
                  <Link className="btn btn-ghost" href="/contact">Hire Me</Link>
                </div>
              </div>
              <div className="hero-r">
                <div className="tagline">
                  <span className="sp"><Icon name="sparkles" /></span> Turning ideas into reliable, production-grade systems.
                </div>
                {heroStats.map((s) => (
                  <div className="stat" key={s.l}>
                    <div className="n">{s.n}</div>
                    <div className="l">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-foot">
              <span className="dot" aria-hidden="true" /> Based in Dhaka, Bangladesh · Working worldwide
            </div>
          </div>
        </header>

        <TechBand />

        {/* PROJECTS */}
        <section className="sec" id="projects">
          <svg className="biggraphic" style={{ right: -60, top: 30, width: 320, height: 280, animation: "drift 26s ease-in-out infinite" }} viewBox="0 0 200 160" aria-hidden="true">
            <path d="M30 30h140v100H30z" />
            <path d="M30 54h140M60 90l-14 14 14 14M100 118h30" />
          </svg>
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <span className="sflair">selected work</span>
                  <div className="eyebrow">Projects</div>
                  <h2 className="sec-title">Selected work</h2>
                </div>
                <Link className="link-arrow" href="/projects">
                  All projects <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Sx kind="stair" items={sxItems(HOME_PROJECTS)} label="Selected projects" />
            </Reveal>
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section className="sec" id="focus">
          <div className="wrap">
            <Reveal>
              <span className="sflair">what I work on</span>
              <div className="eyebrow">Focus</div>
              <h2 className="sec-title">AI agents, automation &amp; real systems</h2>
            </Reveal>
            <Bot className="focus-bot" say="on it, boss" />
            <Reveal delay={80}>
              <FocusShowcase />
            </Reveal>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec" id="services" style={{ background: "var(--tint2)" }}>
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <span className="sflair">what I do</span>
                  <div className="eyebrow">Services</div>
                  <h2 className="sec-title">What I can build for you</h2>
                </div>
                <Link className="link-arrow" href="/services">
                  All services <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <ol className="srows">
              {SERVICES.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 70}>
                    <Link className="srow" href="/services">
                      <span className="srow-n">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="srow-t">{s.title}</h3>
                      <p className="srow-d">{s.desc}</p>
                      <span className="srow-ic" aria-hidden="true"><Icon name={s.icon} /></span>
                      <span className="srow-go" aria-hidden="true"><Icon name="arrowUpRight" /></span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WORK PROCESS */}
        <section className="sec">
          <div className="wrap">
            <Reveal>
              <span className="sflair">how I work</span>
              <div className="eyebrow">Work Process</div>
              <h2 className="sec-title">How I take ideas to production</h2>
            </Reveal>
            <Reveal delay={80}>
              <WorkProcess />
            </Reveal>
          </div>
        </section>

        {/* LIVE PRODUCTS */}
        <section className="sec live-sec" id="live">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <span className="sflair">live right now</span>
                  <div className="eyebrow">Live products</div>
                  <h2 className="sec-title">Products I built, in use today</h2>
                </div>
                <Link className="link-arrow" href="/projects">
                  All projects <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Sx kind="fan" items={sxItems([...LIVE_PROJECTS].reverse())} label="Live products" delay={4200} />
            </Reveal>
          </div>
        </section>

        {/* BLOG */}
        <section className="sec" id="blog">
          <svg className="biggraphic" style={{ left: -50, top: 50, width: 280, height: 280, animation: "driftB 23s ease-in-out infinite" }} viewBox="0 0 120 120" aria-hidden="true">
            <path d="M30 90V40l30-20 30 20v50z" />
            <path d="M48 90V64h24v26M30 40l30 22 30-22" />
          </svg>
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <span className="sflair">field notes</span>
                  <div className="eyebrow">From the Blog</div>
                  <h2 className="sec-title">Writing &amp; insights</h2>
                </div>
                <Link className="link-arrow" href="/blog">
                  All posts <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <div className="blog-grid">
              {posts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 70}>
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

        <Reveal>
          <Cta />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
