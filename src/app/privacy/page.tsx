import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/icons";
import { PAGE_META } from "@/data/meta";
import { PRIVACY, PRIVACY_CONTACT, PRIVACY_UPDATED, type PrivacyPart } from "@/data/privacy";
import { breadcrumbLd, personLd, websiteLd } from "@/data/schema";
import { pageMeta } from "@/data/seo";
import "../privacy.css";

export const metadata: Metadata = pageMeta({ ...PAGE_META.privacy, path: "/privacy", image: "privacy" });

/** The stops the data passes, with something small travelling between them. The words beside it say the same. */
function Path({ stops, from }: PrivacyPart) {
  const both = from === 1;
  const style = { "--n": stops.length, "--hops": both ? 1 : stops.length - 1 } as CSSProperties;
  return (
    <ol className="pv-path" style={style}>
      {stops.map((s, i) => (
        <li key={s.t} className={i === from ? "on" : undefined} style={{ "--i": Math.abs(i - from) } as CSSProperties}>
          <span className="pv-ic"><Icon name={s.icon} /></span>
          {s.t}
        </li>
      ))}
      <li className="pv-track" aria-hidden="true">
        {both && <span className="pv-go half back"><i><Icon name="file" /></i></span>}
        <span className={both ? "pv-go half" : "pv-go"}><i><Icon name="file" /></i></span>
      </li>
    </ol>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Privacy</div>
            <Reveal>
              <h1 className="ph-title">Privacy</h1>
              <p className="ph-desc">What this site does with the things you type or say and the settings you pick.<br />Updated {PRIVACY_UPDATED}.</p>
            </Reveal>
          </div>
        </header>
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="pv">
              {PRIVACY.map((p) => (
                <Reveal key={p.id}>
                  <section className="pv-part" id={p.id}>
                    <div className="pv-text">
                      <h2>{p.title}</h2>
                      {p.text.map((t) => <p key={t}>{t}</p>)}
                      {p.links && (
                        <div className="pv-links">
                          {p.links.map((l) => (
                            <a key={l.href} className="link-arrow" href={l.href} target="_blank" rel="noopener noreferrer">{l.t} <Icon name="arrowUpRight" /></a>
                          ))}
                        </div>
                      )}
                    </div>
                    <Path {...p} />
                  </section>
                </Reveal>
              ))}
            </div>
            <Reveal className="pv-ask">
              <h2>Questions about any of this?</h2>
              <a href={`mailto:${PRIVACY_CONTACT}`}>{PRIVACY_CONTACT}</a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
