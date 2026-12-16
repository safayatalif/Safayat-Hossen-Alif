import Link from "next/link";
import { CoreStack } from "./CoreStack";

/** The core stack as one gliding row of icons, on the same background as the sections around it. */
export function TechBand() {
  return (
    <section className="techband">
      <div className="wrap">
        <div className="tb-head">
          <span className="eyebrow">Core stack</span>
          <Link className="link-arrow" href="/tech">All technologies →</Link>
        </div>
      </div>
      <CoreStack />
    </section>
  );
}
