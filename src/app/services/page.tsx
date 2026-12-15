import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { WorkProcess } from "@/components/WorkProcess";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/icons";
import { SERVICES_FULL } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Engineering services grounded in production experience — full-stack, ERP/HIS, SaaS, real-time, APIs and DevOps.",
};

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Services</div>
            <Reveal>
              <div className="eyebrow" style={{ marginTop: 22 }}>Services</div>
              <h1 className="ph-title">Engineering services, grounded in production</h1>
              <p className="ph-desc">Everything here is something I&apos;ve actually built and shipped — from hospital-wide ERPs to real-time SaaS. Not a generic menu.</p>
            </Reveal>
          </div>
        </header>

        <section className="sec" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="svc-detail">
              {SERVICES_FULL.map((s, i) => (
                <Reveal key={s.title} delay={(i % 2) * 80}>
                  <div className="card svcd">
                    <div className="top">
                      <span className="svc-ic"><Icon name={s.icon} /></span>
                      <h3>{s.title}</h3>
                      <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p>{s.desc}</p>
                    <ul>
                      {s.points.map((p) => (
                        <li key={p}><Icon name="check" /> {p}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: "var(--tint2)" }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Work Process</div>
              <h2 className="sec-title">A clear path from idea to launch</h2>
            </Reveal>
            <Reveal delay={80}><WorkProcess /></Reveal>
          </div>
        </section>

        <Reveal><Cta title="Need one of these built?" text="Tell me what you're working on and I'll map out how I can help." /></Reveal>
      </main>
      <Footer />
    </>
  );
}
