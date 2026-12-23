import Link from "next/link";
import { Icon } from "./icons";
import { SITE } from "@/data/site";
import { Toon } from "./Toon";

/** Closing call to action: headline left, cartoon right. */
export function Cta({
  title = "Have a project in mind?",
  text = "I'm available for SaaS products, business systems and AI automation.",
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
