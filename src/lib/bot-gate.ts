/** What every route of the robot checks before it talks to Google. */

/** Google's terms allow only its paid tier for visitors in the EEA, Switzerland and the UK, so they get the prepared answers and no calls. */
const PAID_ONLY = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB".split(" "),
);
export const aiFor = (req: Request) =>
  !!process.env.GEMINI_API_KEY && !PAID_ONLY.has(req.headers.get("x-vercel-ip-country") ?? "");

export const visitor = (req: Request) =>
  req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

/** Per-visitor limit. It lives in one server instance's memory: enough to stop a runaway script, with Google's own free limit behind it. */
export function limiter(perMinute: number, perDay: number) {
  const hits = new Map<string, number[]>();
  return (who: string, now = Date.now()) => {
    const recent = (hits.get(who) ?? []).filter((t) => now - t < 86_400_000);
    if (recent.length >= perDay || recent.filter((t) => now - t < 60_000).length >= perMinute) return true;
    recent.push(now);
    if (hits.size > 5000) hits.clear();
    hits.set(who, recent);
    return false;
  };
}

export const no = (error: string, status: number) => Response.json({ error }, { status, headers: { "cache-control": "no-store" } });
