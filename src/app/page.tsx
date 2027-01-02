import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import { personLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import { PostRow } from "@/components/PostRow";
import { Stage3D } from "@/components/Stage3D";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TechBand } from "@/components/TechBand";
import { Billboard } from "@/components/Billboard";
import { FlightLine } from "@/components/FlightLine";
import { LiveStage } from "@/components/LiveStage";
import { WorkProcess } from "@/components/WorkProcess";
import { FocusShowcase } from "@/components/FocusShowcase";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Hero3DBack, Hero3DFront } from "@/components/Hero3D";
import { HOME_PROJECTS, sxItems } from "@/data/projects";
import { Icon } from "@/components/icons";
import { CV_URL } from "@/data/cv";
import { SERVICE_MAP, SITE } from "@/data/site";
import { Toon } from "@/components/Toon";
import { ToonFlip } from "@/components/ToonFlip";
import { POSTS } from "@/data/posts";

export const metadata: Metadata = pageMeta({ ...PAGE_META.home, path: "/", image: "home" });

/** the first slider shows the strongest projects, the second one the other live products */
const HOME_FEATURED = 10;

export default function HomePage() {
  const posts = POSTS.slice(0, 3);
  return (
    <>
      <JsonLd data={[personLd, websiteLd]} />
      <Nav />
      <main className="home">
        {/* HERO */}
        <header className="hero">
          <div className="wrap">
            <div className="hero-stage">
              <div className="hero-photo">
                <Hero3DBack />
                <Toon className="hero-toon" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="hero-real" src="/safayat-hossen-alif-portrait.webp" width={1170} height={1184} fetchPriority="high" alt="Safayat Hossen Alif, Software Engineer, in a black blazer and turtleneck" />
                <Hero3DFront />
                <ToonFlip />
              </div>
              <div className="hero-l">
                <div className="hello">Hello, I&apos;m</div>
                <h1>Safayat Hossen Alif</h1>
                <div className="role">Software Engineer</div>
                <p className="d">{SITE.intro}</p>
                <div className="acts">
                  <Link className="btn btn-primary" href="/projects">
                    View Projects <Icon name="arrowUpRight" />
                  </Link>
                  <Link className="btn btn-ghost" href="/about">About Me</Link>
                  <Link className="btn btn-ghost hire" href="/contact">Hire Me</Link>
                  {CV_URL && <a className="btn btn-ghost" href={CV_URL} download>Download CV</a>}
                </div>
              </div>
            </div>
            <div className="hero-foot">
              <Icon name="mapPin" /> Based in Dhaka, working worldwide. Now building products at Gigabit.
            </div>
          </div>
        </header>

        <FlightLine />

        {/* PROJECTS */}
        <section className="sec" id="projects">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <h2 className="sec-title">Selected work</h2>
                </div>
                <Link className="link-arrow" href="/projects">
                  All projects <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Billboard items={sxItems(HOME_PROJECTS.slice(0, HOME_FEATURED))} />
            </Reveal>
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section className="sec" id="focus" data-bot-say="on it, boss">
          <div className="wrap">
            <Reveal>
              <h2 className="sec-title">What I work on</h2>
            </Reveal>
            <Reveal delay={80}>
              <FocusShowcase />
            </Reveal>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec" id="services">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <h2 className="sec-title">What I can build for you</h2>
                </div>
                <Link className="link-arrow" href="/services">
                  All services <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <ol className="srows">
              {SERVICE_MAP.map((g, i) => (
                <li key={g.id}>
                  <Reveal delay={i * 70}>
                    <Link className="srow" href={`/services#${g.id}`}>
                      <h3 className="srow-t">{g.name}</h3>
                      <span className="srow-art"><Stage3D kind={g.scene} mini /></span>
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
              <h2 className="sec-title">How a project runs</h2>
            </Reveal>
            <Reveal delay={80}>
              <WorkProcess />
            </Reveal>
          </div>
        </section>

        <TechBand />

        {/* LIVE PRODUCTS */}
        <section className="sec live-sec" id="live">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <h2 className="sec-title">Products I built, in use today</h2>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <LiveStage items={sxItems(HOME_PROJECTS.slice(HOME_FEATURED).filter((p) => p.live))} />
            </Reveal>
          </div>
        </section>

        {/* BLOG */}
        <section className="sec" id="blog">
          <div className="wrap">
            <Reveal>
              <div className="sec-head-row">
                <div>
                  <h2 className="sec-title">Latest articles</h2>
                </div>
                <Link className="link-arrow" href="/blog">
                  All posts <Icon name="arrowUpRight" />
                </Link>
              </div>
            </Reveal>
            <div className="posts posts-3">
              {posts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 70}>
                  <PostRow p={p} />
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
