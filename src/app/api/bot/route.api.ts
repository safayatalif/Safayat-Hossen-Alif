import { BOT_PROMPT, fixLinks } from "@/lib/bot-knowledge";
import { languageOf, wrongScript } from "@/lib/bot-text";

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
const aiFor = (req: Request) =>
  !!process.env.GEMINI_API_KEY && !PAID_ONLY.has(req.headers.get("x-vercel-ip-country") ?? "");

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

/** Tells the chat whether answers come from the AI, so it can show the right note to visitors. */
export function GET(req: Request) {
  return Response.json({ ai: aiFor(req) }, { headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== req.headers.get("host")) return no("origin", 403);
  if (!aiFor(req)) return no("off", 503);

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

  const lang = languageOf(turns.at(-1)!.parts[0].text);
  const rule = lang === "bn" ? "Answer in Bangla script." : lang === "en" ? "Answer in English." : "Answer in the language of this question, or in English if you can't tell.";
  turns.at(-1)!.parts.push({ text: `(${rule} Answer every part of the question.)` });

  try {
    const signal = AbortSignal.timeout(15_000);
    let text = "";
    // a second try when Google is busy for a moment, or when the answer came back in the wrong script
    for (let i = 0; i < 2; i++) {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: BOT_PROMPT }] },
          contents: text ? turns.slice(-1) : turns,
          // this model hardly thinks by default, and then it drops half of a two-part question; thoughts count as output
          generationConfig: { maxOutputTokens: 2500, thinkingConfig: { thinkingLevel: "low" } },
        }),
        signal,
      });
      if (!res.ok) {
        // status only: the reason shows in Vercel's logs, and neither the key nor the visitor's words do
        console.error(`robot: Gemini answered ${res.status}`);
        if (text) break;
        if (!i && (res.status === 429 || res.status >= 500)) {
          await new Promise((r) => setTimeout(r, 1200));
          continue;
        }
        return no(res.status === 429 ? "busy" : "down", res.status === 429 ? 429 : 502);
      }
      const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };
      text = (data.candidates?.[0]?.content?.parts ?? [])
        .filter((p) => !p.thought)
        .map((p) => p.text ?? "")
        .join("")
        .replace(/\*\*|`/g, "")
        .trim() || text;
      if (text && !wrongScript(text, lang)) break;
    }
    return text ? Response.json({ text: fixLinks(text.slice(0, 1200)) }) : no("empty", 502);
  } catch (e) {
    console.error(`robot: ${e instanceof Error ? e.name : "failed"}`);
    return no("down", 502);
  }
}
