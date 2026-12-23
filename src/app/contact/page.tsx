import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import { breadcrumbLd, personLd, websiteLd } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Bot } from "@/components/Bot";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/icons";
import { SITE } from "@/data/site";

export const metadata: Metadata = pageMeta({ ...PAGE_META.contact, path: "/contact", image: "contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]), personLd, websiteLd]} />
      <Nav />
      <main>
        <header className="pagehead">
          <div className="wrap">
            <div className="crumb"><Link href="/">Home</Link> / Contact</div>
          </div>
        </header>
        <section className="sec" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="contact-grid">
              <Reveal>
                <div>
                  <div className="eyebrow">Contact</div>
                  <h1 className="ct-title">Let&apos;s build<br />something solid</h1>
                  <p className="ct-desc">
                    Tell me what you want to build, who will use it and when you need it. A few lines are enough to start.
                  </p>
                  <div className="mailscene" aria-hidden="true">
                    <div className="ms-stage">
                      <div className="ms-env">
                        <div className="ms-back" />
                        <div className="ms-card c1"><i /><i /><i /></div>
                        <div className="ms-card c2"><i /><i /><i /></div>
                        <div className="ms-front" />
                        <div className="ms-flap" />
                      </div>
                      <span className="ms-orb o1">@</span>
                      <span className="ms-orb o2">✉</span>
                      <span className="ms-orb o3">✓</span>
                    </div>
                    <div className="ms-shadow" />
                  </div>
                  <div className="ct-list">
                    <a className="ct-item" href={`mailto:${SITE.email}`}>
                      <span className="ct-ic"><Icon name="mail" /></span>
                      <span><span className="ct-lbl">Email</span><span className="ct-val">{SITE.email}</span></span>
                    </a>
                    <a className="ct-item" href={`tel:${SITE.phoneHref}`}>
                      <span className="ct-ic"><Icon name="phone" /></span>
                      <span><span className="ct-lbl">Phone</span><span className="ct-val">{SITE.phone}</span></span>
                    </a>
                    <div className="ct-item">
                      <span className="ct-ic"><Icon name="mapPin" /></span>
                      <span><span className="ct-lbl">Location</span><span className="ct-val">{SITE.location}</span></span>
                    </div>
                  </div>
                  <div className="ct-socials">
                    <a className="icon-btn" href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
                    <a className="icon-btn" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
                    <a className="icon-btn" href={`mailto:${SITE.email}`} aria-label="Email"><Icon name="mail" /></a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="ct-form-wrap">
                  <Bot className="ct-bot" say="I'll fly it over" />
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
