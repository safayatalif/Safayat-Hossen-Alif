import Link from "next/link";
import { Icon } from "./icons";
import { TechBackground } from "./TechBackground";
import { SITE } from "@/data/site";
import { Toon } from "./Toon";

export function Cta({
  title = "Have a project in mind?",
  text = "Enterprise system, SaaS product, or real-time feature — I'm open to select engineering work and collaborations.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="cta-card">
          <TechBackground compact />
          <Toon pose="wave" className="cta-toon" />
          <span className="sflair">let&apos;s talk</span>
          <div className="eyebrow">Let&apos;s Work Together</div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="cta-actions">
            <Link className="btn btn-primary" href="/contact">
              Start a Project <Icon name="arrowUpRight" />
            </Link>
            <a className="btn btn-ghost" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
