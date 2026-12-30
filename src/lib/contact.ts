import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { LIMITS, TOPICS, type Letter } from "../data/letter.ts";

/** What the contact form accepts, and what keeps strangers from using it to send mail to other people. Server only. */
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/i;
const text = (v: unknown) => (typeof v === "string" ? v : "");

/** The letter with its spaces and line breaks tidied, or the name of the field that is wrong. */
export function readLetter(body: unknown): Letter | "name" | "email" | "topic" | "message" {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  // a name goes into a subject line, so it is always one line
  const name = text(b.name).replace(/[\p{C}\s]+/gu, " ").trim();
  const email = text(b.email).trim();
  const topic = text(b.topic);
  const message = text(b.message).replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim();
  if (!name || name.length > LIMITS.name) return "name";
  if (email.length > LIMITS.email || !EMAIL.test(email)) return "email";
  if (!TOPICS.includes(topic)) return "topic";
  if (!message || message.length > LIMITS.message) return "message";
  return { name, email, topic, message };
}

const TITLES = new Set("md mohd mr mrs ms miss mst mx dr prof engr eng sir".split(" "));

/**
 * One word to greet the visitor with, or "" when the name isn't clearly a name. The confirmation goes to an address
 * nobody has proved is theirs, so this single word is all it may carry of what the visitor typed.
 */
export function greetingName(name: string) {
  const word = name.split(" ").find((w) => !TITLES.has(w.toLowerCase().replace(/\.$/, ""))) ?? "";
  return /^\p{L}[\p{L}\p{M}'’-]{1,19}$/u.test(word) ? word : "";
}

const MIN_AGE = 3_000;
const MAX_AGE = 12 * 3_600_000;
const sign = (at: string, secret: string) => createHmac("sha256", secret).update(`contact-form:${at}`).digest("base64url");

/** The form asks for a pass when someone starts writing, and a letter needs one that is a few seconds old. */
export const makePass = (secret: string, now = Date.now()) => `${now}.${sign(String(now), secret)}`;

export function passIsGood(pass: unknown, secret: string, now = Date.now()) {
  const [at, mac = ""] = text(pass).split(".");
  const good = Buffer.from(sign(at, secret));
  const got = Buffer.from(mac);
  const age = now - Number(at);
  return got.length === good.length && timingSafeEqual(got, good) && age >= MIN_AGE && age <= MAX_AGE;
}

const hash = (...parts: string[]) => createHash("sha256").update(JSON.stringify(parts)).digest("hex");

/** Resend never sends twice for the same key within 24 hours, on any server. The same letter pressed twice arrives once... */
export const letterKey = (l: Letter) => `letter/${hash(l.name, l.email, l.topic, l.message)}`;

/** ...and one address gets one confirmation a day, however many letters name it. Spellings of the same inbox count as one. */
export function confirmKey(email: string) {
  let [user, host] = email.toLowerCase().split("@");
  user = user.split("+")[0];
  if (host === "googlemail.com") host = "gmail.com";
  if (host === "gmail.com") user = user.replaceAll(".", "");
  return `confirm/${hash(`${user}@${host}`)}`;
}

/** Counts per visitor and for everyone, in one server instance's memory. The keys above and Resend's own daily limit stand behind it. */
export function makeLimiter({ perTenMinutes, perDay, everyone }: { perTenMinutes: number; perDay: number; everyone: number }) {
  const hits = new Map<string, number[]>();
  let all: number[] = [];
  return (ip: string, now = Date.now()) => {
    // an IPv6 visitor owns a whole /64, so that is what counts
    const who = ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip;
    const day = (t: number) => now - t < 86_400_000;
    const mine = (hits.get(who) ?? []).filter(day);
    all = all.filter(day);
    if (all.length >= everyone || mine.length >= perDay || mine.filter((t) => now - t < 600_000).length >= perTenMinutes) return true;
    mine.push(now);
    all.push(now);
    if (hits.size > 5000) hits.clear();
    hits.set(who, mine);
    return false;
  };
}
