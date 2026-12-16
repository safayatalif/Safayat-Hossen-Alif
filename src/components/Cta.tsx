import Link from "next/link";
import { Icon } from "./icons";
import { SITE } from "@/data/site";
import { Toon } from "./Toon";

/** Closing call to action: open layout on the page background, no card. Headline left, cartoon right. */
export function Cta({
  title = "Have a project in mind?",
  text = "Enterprise system, SaaS product, or real-time feature. I'm open to select engineering work and collaborations.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="sec cta-sec">
      <div className="wrap">
        <div className="cta-open">
          <div className="cta-copy">
            <div className="eyebrow">Let&apos;s Work Together</div>
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="cta-actions">
              <Link className="btn btn-primary" href="/contact">
                Start a Project <Icon name="arrowUpRight" />
              </Link>
              <a className="cta-mail" href={`mailto:${SITE.email}`}>
                <Icon name="mail" /> {SITE.email}
              </a>
            </div>
          </div>
          <Toon pose="wave" className="cta-toon" />
        </div>
      </div>
    </section>
  );
}
