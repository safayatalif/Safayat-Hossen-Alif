import { BOT_PROMPT, fixPaths } from "@/lib/bot-knowledge";

export const dynamic = "force-dynamic";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MAX_CHARS = 400;
const MAX_TURNS = 8;
const PER_MINUTE = 8;
const PER_DAY = 60;

/** Google's terms allow only its paid tier for visitors in the EEA, Switzerland and the UK, so they get the prepared answers. */
const PAID_ONLY = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB".split(" "),
);
const key = () => process.env.GEMINI_API_KEY?.trim() ?? "";
const countryOf = (req: Request) => req.headers.get("x-vercel-ip-country") ?? "";
const whyNot = (req: Request) => (!key() ? "no-key" : PAID_ONLY.has(countryOf(req)) ? "country" : null);

/** How Gemini's last call from this server instance ended: "ok", an HTTP status, or the name of an error. */
let last: string | null = null;

/** Per-visitor limit. It lives in one server instance's memory: enough to stop a runaway script, with Google's own free limit behind it. */
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 86_400_000);
  if (recent.length >= PER_DAY || recent.filter((t) => now - t < 60_000).length >= PER_MINUTE) return true;
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return false;
}

const no = (error: string, status: number) => Response.json({ error }, { status });

/**
 * Tells the chat whether answers come from the AI, so it can show the right note to visitors.
 * Opened in a browser it also says why not, and which Vercel project and environment answer. The key never shows.
 */
export function GET(req: Request) {
  const why = whyNot(req);
  return Response.json(
    {
      ai: !why,
      why,
      last,
      country: countryOf(req) || null,
      env: process.env.VERCEL_ENV ?? null,
      site: process.env.VERCEL_PROJECT_PRODUCTION_URL ?? null,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
    },
    { headers: { "cache-control": "no-store" } },
  );
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== req.headers.get("host")) return no("origin", 403);
  if (whyNot(req)) return no("off", 503);

  const body: unknown = await req.json().catch(() => null);
  const list = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list)) return no("bad", 400);
  const turns = list
    .slice(-MAX_TURNS)
    .filter((m) => (m?.role === "user" || m?.role === "bot") && typeof m.text === "string" && m.text.trim())
    .map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: String(m.text).slice(0, m.role === "user" ? MAX_CHARS : 900) }] }));
  while (turns[0]?.role === "model") turns.shift();
  if (turns.at(-1)?.role !== "user") return no("bad", 400);

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (tooMany(ip)) return no("busy", 429);

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key() },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: BOT_PROMPT }] },
        contents: turns,
        generationConfig: { maxOutputTokens: 1000 },
      }),
      signal: AbortSignal.timeout(15_000),
    });
    last = res.ok ? "ok" : String(res.status);
    if (!res.ok) {
      // status only: the reason shows in Vercel's logs, and neither the key nor the visitor's words do
      console.error(`robot: Gemini answered ${res.status}`);
      return no(res.status === 429 ? "busy" : "down", res.status === 429 ? 429 : 502);
    }
    const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };
    const text = (data.candidates?.[0]?.content?.parts ?? [])
      .filter((p) => !p.thought)
      .map((p) => p.text ?? "")
      .join("")
      .replace(/\*\*|`/g, "")
      .trim();
    return text ? Response.json({ text: fixPaths(text).slice(0, 1200) }) : no("empty", 502);
  } catch (e) {
    last = e instanceof Error ? e.name : "failed";
    console.error(`robot: ${last}`);
    return no("down", 502);
  }
}
