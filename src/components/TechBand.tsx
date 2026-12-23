import Link from "next/link";
import { CoreStack } from "./CoreStack";
import { Icon } from "./icons";

/** Core stack: short copy on the left, the moving logo rows on the right. */
export function TechBand() {
  return (
    <section className="techband">
      <div className="wrap">
        <div className="tb-grid">
          <div className="tb-copy">
            <span className="eyebrow">Core stack</span>
            <h2 className="sec-title">The tools I use most</h2>
            <p>TypeScript on both ends, PostgreSQL for the data, and AI agents where they save time.</p>
            <Link className="link-arrow" href="/tech">All technologies <Icon name="arrowUpRight" /></Link>
          </div>
          <CoreStack />
        </div>
      </div>
    </section>
  );
}
