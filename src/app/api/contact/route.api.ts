import { SITE } from "@/data/site";
import { SITE_URL } from "@/data/site-url.mjs";
import { confirmKey, letterKey, makeLimiter, makePass, passIsGood, readLetter } from "@/lib/contact";
import { confirmMail, letterMail, type Mail } from "@/lib/mail";

export const dynamic = "force-dynamic";

const KEY = process.env.RESEND_API_KEY;
/** An address on the domain that is verified in Resend. Nobody reads it: replies go to the visitor or to Safayat. */
const FROM = "hello@safayat.me";
const TO = SITE.email;

const sender = { name: SITE.name, role: SITE.role, place: SITE.shortLocation, github: SITE.github, linkedin: SITE.linkedin, url: SITE_URL };
// a letter is two emails, and Resend's free plan sends 100 a day
const tooMany = makeLimiter({ perTenMinutes: 3, perDay: 8, everyone: 40 });
const no = (error: string, status: number) => Response.json({ error }, { status });

async function send(mail: Mail, to: string, from: string, replyTo: string, key: string, headers?: Record<string, string>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${KEY}`, "content-type": "application/json", "user-agent": "portfolio-contact-form/1.0", "idempotency-key": key },
    body: JSON.stringify({ from, to: [to], reply_to: replyTo, ...mail, headers }),
    signal: AbortSignal.timeout(10_000),
  });
  if (res.ok) return 200;
  // the error's name only: the key, the addresses and the visitor's words stay out of the logs
  const why = (await res.json().catch(() => null)) as { name?: string } | null;
  console.error(`contact: Resend answered ${res.status} ${why?.name ?? ""}`);
  return res.status;
}

/** Tells the form whether this site can send mail, and hands it the pass a letter needs. */
export function GET() {
  return Response.json(KEY ? { on: true, pass: makePass(KEY) } : { on: false }, { headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  if (URL.parse(req.headers.get("origin") ?? "")?.host !== req.headers.get("host")) return no("origin", 403);
  if (!KEY) return no("off", 503);

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const letter = readLetter(body);
  if (typeof letter === "string") return no(letter, 400);
  // people don't see this field, programs that fill in every field do
  if (body?.website) return no("bot", 400);
  if (!passIsGood(body?.pass, KEY)) return no("pass", 403);
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (tooMany(ip)) return no("busy", 429);

  try {
    const status = await send(letterMail(letter, sender), TO, `Portfolio <${FROM}>`, letter.email, letterKey(letter));
    // a key or a domain that Resend doesn't accept (yet) is the same as no key: the form opens the visitor's email app
    if (status === 401 || status === 403) return no("off", 503);
    if (status !== 200) return no("down", 502);
  } catch (e) {
    console.error(`contact: ${e instanceof Error ? e.name : "failed"}`);
    return no("down", 502);
  }

  // The letter has arrived. A confirmation that fails, or was already sent to this address today, takes nothing away from that.
  // The changing header makes Resend refuse the second one instead of answering as if it had sent it.
  const status = await send(confirmMail(letter, sender), letter.email, `${SITE.name} <${FROM}>`, TO, confirmKey(letter.email), {
    "Auto-Submitted": "auto-replied",
    "X-Auto-Response-Suppress": "All",
    "X-Entity-Ref-ID": crypto.randomUUID(),
  }).catch(() => 0);
  return Response.json({ ok: true, confirmed: status === 200 });
}
