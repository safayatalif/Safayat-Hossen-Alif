import "../../app/explain.css";
import { Explainer } from "./Explainer";
import type { Drawing } from "./kit";
import * as assist from "./assist";
import * as evals from "./evals";
import * as harness from "./harness";
import * as lead from "./lead";
import * as mcp from "./mcp";
import * as monorepo from "./monorepo";
import * as nextjs from "./nextjs";
import * as oracle from "./oracle";
import * as qwen from "./qwen";
import * as realtime from "./realtime";
import * as skills from "./skills";
import * as tenants from "./tenants";

/** Every drawing by the name an article uses for it: "::draw one-bid" on a line of its own */
export const DRAWINGS: Record<string, Drawing> = {
  "stay-local": qwen.stayLocal,
  "memory-fit": qwen.memoryFit,
  "context-window": qwen.contextWindow,
  "harness-layers": harness.layers,
  "first-draft": harness.firstDraft,
  "check-speed": harness.checkSpeed,
  "said-done": evals.saidDone,
  "three-in-a-row": evals.threeInARow,
  "two-sets": evals.twoSets,
  "one-plug": mcp.onePlug,
  "stateless": mcp.stateless,
  "job-tool": mcp.jobTool,
  "page-parts": nextjs.pageParts,
  "one-cookie": nextjs.oneCookie,
  "heavy-part": nextjs.heavyPart,
  "three-models": tenants.threeModels,
  "row-guard": tenants.rowGuard,
  "one-bid": realtime.oneBid,
  "second-server": realtime.secondServer,
  "two-bids": realtime.twoBids,
  "wrong-guess": oracle.wrongGuess,
  "hidden-column": oracle.hiddenColumn,
  "query-per-row": oracle.queryPerRow,
  "import-rules": monorepo.importRules,
  "contract": monorepo.contract,
  "wider-circle": lead.widerCircle,
  "vague-request": lead.vagueRequest,
  "three-lanes": assist.threeLanes,
  "five-steps": assist.fiveSteps,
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
