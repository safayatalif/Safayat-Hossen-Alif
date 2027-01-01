import { aiFor, limiter, no, visitor } from "@/lib/bot-gate";
import { CALL_MINUTES, CALL_PROMPT } from "@/lib/call-prompt";

export const dynamic = "force-dynamic";

const MODEL = process.env.GEMINI_LIVE_MODEL || "gemini-live-1";
/** Google's free tier allows few calls a day for the whole site, so one visitor can't use them all up. */
const tooMany = limiter(3, 8);

/**
 * A pass for one call. The visitor's browser talks to Google directly with it, which keeps the voice quick.
 * The pass opens one call within a minute, runs out soon after the longest call, and is tied to the model and the
 * instructions below, so it is of no use for anything else. The key itself never leaves the server.
 */
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin || URL.parse(origin)?.host !== req.headers.get("host")) return no("origin", 403);
  if (!aiFor(req)) return no("off", 503);
  if (tooMany(visitor(req))) return no("busy", 429);

  const at = (ms: number) => new Date(Date.now() + ms).toISOString();
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/auth_tokens", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
      body: JSON.stringify({
        uses: 1,
        newSessionExpireTime: at(60_000),
        expireTime: at((CALL_MINUTES + 1) * 60_000),
        bidiGenerateContentSetup: {
          model: `models/${MODEL}`,
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } } },
          },
          systemInstruction: { parts: [{ text: CALL_PROMPT }] },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`robot call: Gemini answered ${res.status}`);
      return res.status === 429 ? no("busy", 429) : no("down", 502);
    }
    const { name } = (await res.json()) as { name?: string };
    if (!name) return no("down", 502);
    return Response.json({ pass: name, model: `models/${MODEL}` }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.error(`robot call: ${e instanceof Error ? e.name : "failed"}`);
    return no("down", 502);
  }
}
