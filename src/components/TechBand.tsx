import Link from "next/link";
import { TechMarquee } from "./TechMarquee";

/** The stack as two moving rows of logos, on the same background as the sections around it. */
export function TechBand() {
  return (
    <section className="techband">
      <div className="wrap">
        <div className="tb-head">
          <span className="eyebrow">My stack</span>
          <Link className="link-arrow" href="/tech">All technologies →</Link>
        </div>
      </div>
      <TechMarquee rows={2} />
    </section>
  );
}
