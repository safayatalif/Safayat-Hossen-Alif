"use client";

import { useRef, useState, type FormEvent } from "react";
import { LIMITS, TOPICS } from "@/data/letter";
import { SITE } from "@/data/site";
import { Icon } from "./icons";

/**
 * The contact form is a letter. Fields sit inside the sentence, the topic is picked
 * from chips, and on send the letter folds into a paper plane that flies away.
 * /api/contact emails the letter to Safayat and a confirmation to the visitor. Where it can't
 * (no key, or a static export), the visitor's email app opens instead. Nothing has been sent at that point,
 * so the note says so, the letter keeps its text and the message can be copied.
 */
type State = "idle" | "flying" | "sent" | "mail" | "error";

const WRONG: Record<string, string> = {
  name: "Please check your name.",
  email: "That email address doesn't look complete.",
  message: "Please check your message.",
  busy: "That was a lot of letters in a short time.",
};

const getPass = (): Promise<{ on?: boolean; pass?: string }> =>
  fetch("/api/contact").then((r) => (r.ok ? r.json() : {})).catch(() => ({}));

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [run, setRun] = useState(0);
  const [draft, setDraft] = useState({ to: "", body: "" });
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [wrong, setWrong] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const pass = useRef<ReturnType<typeof getPass> | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) || "");
    const letter = { name: get("name"), email: get("email"), topic: get("topic"), message: get("message"), website: get("website") };
    const body = `${letter.message}\n\nFrom ${letter.name} (${letter.email})`;
    const to = `mailto:${SITE.email}?subject=${encodeURIComponent(letter.topic)}&body=${encodeURIComponent(body)}`;
    setDraft({ to, body });
    setCopied(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    setState("flying");
    const flight = wait(reduced ? 0 : 1700);
    const post = async (p?: string) => {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...letter, pass: p }) });
      return { ok: res.ok, ...((await res.json().catch(() => ({}))) as { error?: string; confirmed?: boolean }) };
    };
    const byHand = () => {
      pass.current = null;
      window.location.href = to;
      setState("mail");
    };
    try {
      const first = await (pass.current ??= getPass());
      if (!first.on) return byHand();
      let out = await post(first.pass);
      if (out.error === "pass") {
        // the page was open for half a day, or the letter was very quick: a new pass has to be a few seconds old
        const next = await (pass.current = getPass());
        await wait(3500);
        out = await post(next.pass);
      }
      if (out.error === "off") return byHand();
      await flight;
      if (!out.ok) {
        setWrong(WRONG[out.error ?? ""] ?? "");
        setState("error");
        return;
      }
      setConfirmed(!!out.confirmed);
      form.reset();
      setState("sent");
    } catch {
      setWrong("");
      setState("error");
    }
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft.body);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const done = state === "sent" || state === "mail" || state === "error";

  return (
    <div className={`letter-wrap is-${state}`} key={run}>
      <form className="letter" onSubmit={onSubmit} onFocus={() => { pass.current ??= getPass(); }} ref={formRef}>
        <div className="letter-stamp" aria-hidden="true">
          <span>SA</span>
          <small>DHAKA</small>
        </div>
        <div className="letter-postmark" aria-hidden="true">2026 · AIR MAIL</div>
        <p className="letter-hi">Hi Safayat,</p>
        <div className="letter-line">
          <span>my name is</span>
          <label className="sr" htmlFor="nm">Name</label>
          <input id="nm" name="name" type="text" required maxLength={LIMITS.name} placeholder="your name" autoComplete="name" />
          <span>and you can reach me at</span>
          <label className="sr" htmlFor="em">Email</label>
          <input id="em" name="email" type="email" required maxLength={LIMITS.email} placeholder="you@company.com" autoComplete="email" />
        </div>
        <div className="letter-line">
          <span>I&apos;d like to talk about</span>
        </div>
        <div className="letter-topics" role="radiogroup" aria-label="Topic">
          {TOPICS.map((t, i) => (
            <label key={t} className="topic">
              <input type="radio" name="topic" value={t} defaultChecked={i === 0} />
              <span>{t}</span>
            </label>
          ))}
        </div>
        <label className="sr" htmlFor="ms">Message</label>
        <textarea id="ms" name="message" required maxLength={LIMITS.message} placeholder="Tell me a little about it…" rows={4} />
        {/* a trap for programs that fill in every field; people and screen readers never meet it */}
        <div className="sr" aria-hidden="true">
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="letter-foot">
          <span className="letter-sign">Thanks!</span>
          <button className="btn btn-primary letter-send" type="submit" disabled={state === "flying"}>
            Send it flying <Icon name="send" />
          </button>
        </div>
      </form>

      <svg className="plane" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M4 30 60 6 44 58 32 38z" fill="var(--card)" stroke="var(--ac)" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M60 6 32 38 28 54" fill="none" stroke="var(--ac)" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      <div className="plane-trail" aria-hidden="true" />

      {done && (
        <div ref={(el) => el?.firstElementChild?.scrollIntoView({ block: "nearest" })} className={`letter-note${state === "error" ? " err" : ""}`} role="status">
          <span className="mt-ic"><Icon name={state === "error" ? "x" : state === "mail" ? "mail" : "check"} /></span>
          <div>
            <b>{state === "sent" ? "Message sent" : state === "mail" ? "One more step: press send" : "It didn't go through"}</b>
            <small>
              {state === "sent" && `${confirmed ? "A confirmation is on its way to your email. " : ""}I usually reply within a day.`}
              {state === "mail" && <>Nothing is sent yet. Your email app should open with the message ready. If it didn&apos;t, copy the message and email it to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>}
              {state === "error" && <>{wrong} Your letter is still here, so you can try again, or send it to <a href={draft.to}>{SITE.email}</a> from your own email.</>}
            </small>
          </div>
          <div className="letter-acts">
            {(state === "mail" || state === "error") && (
              <button type="button" className={`btn ${state === "mail" ? "btn-primary" : "btn-ghost"}`} onClick={copyDraft}>
                {copied ? "Copied" : "Copy message"}
              </button>
            )}
            {state === "sent" ? (
              <button type="button" className="btn btn-ghost" onClick={() => { setState("idle"); setRun((k) => k + 1); }}>
                Write another
              </button>
            ) : (
              <button type="button" className={`btn ${state === "error" ? "btn-primary" : "btn-ghost"}`} onClick={() => setState("idle")}>
                Back to my letter
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
