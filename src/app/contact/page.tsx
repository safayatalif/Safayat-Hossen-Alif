import type { Metadata } from "next";
import { pageMeta } from "@/data/seo";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Bot } from "@/components/Bot";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/icons";
import { SITE } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Get in touch with Safayat Hossen Alif for engineering work and collaborations.",
  path: "/contact",
  image: "contact",
});

export default function ContactPage() {
  return (
    <>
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
                  <h2 className="ct-title">Let&apos;s build<br />something solid</h2>
                  <p className="ct-desc">
                    Got a product, platform or system in mind? Write me a letter.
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
