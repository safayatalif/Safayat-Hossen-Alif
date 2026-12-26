import "../../app/explain.css";
import { Explainer } from "./Explainer";
import type { Drawing } from "./kit";
import * as realtime from "./realtime";
import * as skills from "./skills";

/** Every drawing by the name an article uses for it: "::draw one-bid" on a line of its own */
export const DRAWINGS: Record<string, Drawing> = {
  "one-bid": realtime.oneBid,
  "skill-chain": skills.skillChain,
  "old-badge": skills.oldBadge,
  "read-first": skills.readFirst,
};

export function Explain({ name }: { name: string }) {
  const d = DRAWINGS[name];
  if (!d) throw new Error(`There is no drawing called "${name}"`);
  return (
    <Explainer title={d.title} steps={d.steps}>
      <svg className="ex-d ex-w" viewBox={`0 0 820 ${d.h[0]}`} role="img" aria-label={d.label}>{d.draw(false)}</svg>
      <svg className="ex-d ex-n" viewBox={`0 0 360 ${d.h[1]}`} role="img" aria-label={d.label}>{d.draw(true)}</svg>
    </Explainer>
  );
}
