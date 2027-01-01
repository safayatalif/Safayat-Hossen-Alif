import { aiFor, limiter, no, visitor } from "@/lib/bot-gate";
import { CALL_MINUTES, CALL_PAGES, CALL_PROMPT, CALL_WORDS } from "@/lib/call-prompt";

export const dynamic = "force-dynamic";

/** Each model has its own free calls for the day, so the second one picks up when the first has none left. */
const MODELS = [process.env.GEMINI_LIVE_MODEL || "gemini-live-1", "gemini-4-live"];
/** Google's free tier allows few calls a day for the whole site, so one visitor can't use them all up. A call that is put back counts again. */
const tooMany = limiter(6, 14);

/** The robot's first words. Visitors in Bangladesh hear Bangla, everyone else English; after that it follows the caller. */
const HELLO = {
  en: ["Hey! I'm Safayat's robot. What would you like to know?", "Hi there, Safayat's robot here! What can I tell you?", "Hello! You've got Safayat's robot. What are you curious about?"],
  bn: ["হ্যালো! আমি সাফায়াতের রোবট। বলেন, কী জানতে চান?", "হাই! সাফায়াতের রোবট বলছি। বলেন, কী জানতে ইচ্ছে করছে?", "হ্যালো, সাফায়াতের রোবট ধরেছে! কী জানতে চান, বলেন?"],
};
const hello = (req: Request) => {
  const bangla = req.headers.get("x-vercel-ip-country") === "BD" || /^bn\b/i.test(req.headers.get("accept-language") ?? "");
  const lines = HELLO[bangla ? "bn" : "en"];
  return lines[Math.floor(Math.random() * lines.length)];
};

/** The chat asks this when it opens, so the server is awake by the time someone calls. */
export const GET = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } });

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

  const ask = new URL(req.url).searchParams;
  const model = MODELS[Number(ask.get("spare") ?? 0)];
  if (!model) return no("busy", 429);

  const at = (ms: number) => new Date(Date.now() + ms).toISOString();
  /** tuned: with settings that not every voice model takes. */
  const mint = (tuned: boolean) =>
    fetch("https://generativelanguage.googleapis.com/v1beta/auth_tokens", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
      body: JSON.stringify({
        uses: 1,
        newSessionExpireTime: at(60_000),
        expireTime: at((CALL_MINUTES + 1) * 60_000),
        bidiGenerateContentSetup: {
          model: `models/${model}`,
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } } },
          },
          systemInstruction: { parts: [{ text: CALL_PROMPT }] },
          inputAudioTranscription: tuned ? { customVocabulary: CALL_WORDS } : {},
          outputAudioTranscription: {},
          ...(tuned && {
            // it answers after half a second of silence; shorter would cut off people who stop to think
            realtimeInputConfig: { automaticActivityDetection: { silenceDurationMs: 500, prefixPaddingMs: 200 } },
            tools: [{ functionDeclarations: [{ name: "end_call", description: "Hangs up the phone. Use it only after the caller has said goodbye, or has said there is nothing else, and after you have said goodbye yourself." }] }],
          }),
        },
      }),
      signal: AbortSignal.timeout(8_000),
    });
  try {
    const tuned = !ask.has("plain");
    let res = await mint(tuned);
    if (tuned && res.status === 400) {
      console.warn(`robot call: ${model} takes only the plain setup. ${(await res.text()).slice(0, 300)}`);
      res = await mint(false);
    }
    if (!res.ok) {
      console.error(`robot call: Gemini answered ${res.status}`);
      return res.status === 429 ? no("busy", 429) : no("down", 502);
    }
    const { name } = (await res.json()) as { name?: string };
    if (!name) return no("down", 502);
    return Response.json({ pass: name, model: `models/${model}`, hello: hello(req), pages: CALL_PAGES }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.error(`robot call: ${e instanceof Error ? e.name : "failed"}`);
    return no("down", 502);
  }
}
