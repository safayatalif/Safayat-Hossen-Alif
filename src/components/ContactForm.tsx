"use client";

import { useRef, useState, type FormEvent } from "react";
import { SITE } from "@/data/site";
import { Icon } from "./icons";

/**
 * The contact form is a letter. Fields sit inside the sentence, the topic is picked
 * from chips, and on send the letter folds into a paper plane that flies away.
 * Sending, in order of preference:
 * 1. NEXT_PUBLIC_WEB3FORMS_KEY set: posts to Web3Forms, which emails every message to the inbox the key belongs to.
 * 2. NEXT_PUBLIC_FORM_ENDPOINT set: posts JSON to that URL (Formspree, your own API...).
 * 3. Neither: opens the visitor's email app addressed to SITE.email. Nothing has been sent at that point,
 *    so the note says so, the letter keeps its text and the message can be copied.
 */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const ENDPOINT = WEB3FORMS_KEY ? "https://api.web3forms.com/submit" : process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const TOPICS = ["A new website", "A SaaS product", "An ERP system", "Something else"];

type State = "idle" | "flying" | "sent" | "mail" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [run, setRun] = useState(0);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("topic") || "Project enquiry");
    const message = String(data.get("message") || "");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));

    if (ENDPOINT) {
      setState("flying");
      try {
        const [res] = await Promise.all([
          fetch(ENDPOINT, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify(
              WEB3FORMS_KEY
                ? { access_key: WEB3FORMS_KEY, subject: `Portfolio: ${subject}`, from_name: name, name, email, replyto: email, topic: subject, message }
                : { name, email, subject, message },
            ),
          }),
          wait(1700),
        ]);
        if (!res.ok) throw new Error(String(res.status));
        if (WEB3FORMS_KEY) {
          const out = (await res.json().catch(() => null)) as { success?: boolean } | null;
          if (!out?.success) throw new Error("not sent");
        }
        form.reset();
        setState("sent");
      } catch {
        setState("error");
      }
      return;
    }

    const body = `${message}\n\nFrom ${name} (${email})`;
    setDraft(body);
    setCopied(false);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState("mail");
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const done = state === "sent" || state === "mail" || state === "error";

  return (
    <div className={`letter-wrap is-${state}`} key={run}>
      <form className="letter" onSubmit={onSubmit} ref={formRef}>
        <div className="letter-stamp" aria-hidden="true">
          <span>SA</span>
          <small>DHAKA</small>
        </div>
        <div className="letter-postmark" aria-hidden="true">2026 · AIR MAIL</div>
        <p className="letter-hi">Hi Safayat,</p>
        <div className="letter-line">
          <span>my name is</span>
          <label className="sr" htmlFor="nm">Name</label>
          <input id="nm" name="name" type="text" required placeholder="your name" autoComplete="name" />
          <span>and you can reach me at</span>
          <label className="sr" htmlFor="em">Email</label>
          <input id="em" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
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
        <textarea id="ms" name="message" required placeholder="Tell me a little about it…" rows={4} />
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
        <div className={`letter-note${state === "error" ? " err" : ""}`} role="status">
          <span className="mt-ic"><Icon name={state === "error" ? "x" : state === "mail" ? "mail" : "check"} /></span>
          <div>
            <b>{state === "sent" ? "Message sent" : state === "mail" ? "One more step: press send" : "It didn't go through"}</b>
            <small>
              {state === "sent" && "I usually reply within a day."}
              {state === "mail" && <>Nothing is sent yet. Your email app should open with the message ready. If it didn&apos;t, copy the message and email it to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>}
              {state === "error" && <>Your letter is still here, so you can try again, or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> directly.</>}
            </small>
          </div>
          <div className="letter-acts">
            {state === "mail" && (
              <button type="button" className="btn btn-primary" onClick={copyDraft}>
                {copied ? "Copied" : "Copy message"}
              </button>
            )}
            {state === "sent" ? (
              <button type="button" className="btn btn-ghost" onClick={() => { setState("idle"); setRun((k) => k + 1); }}>
                Write another
              </button>
            ) : (
              <button type="button" className="btn btn-ghost" onClick={() => setState("idle")}>
                Back to my letter
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
