"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/data/site";
import { Icon } from "./icons";
import { MailSend, EnvelopeIdle } from "./MailSend";

/**
 * Sends to NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree or Web3Forms URL) when it is set.
 * Without it, the form opens the visitor's email app with the message filled in.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type State = "idle" | "sending" | "sent" | "mail" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [fly, setFly] = useState(0);
  const [toast, setToast] = useState<{ t: string; s?: string }>({ t: "Message sent" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "Project enquiry");
    const message = String(data.get("message") || "");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));

    if (ENDPOINT) {
      setState("sending");
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setToast({ t: "Message sent", s: "I usually reply within a day." });
        setFly((k) => k + 1);
        setState("sent");
      } catch {
        setState("error");
      }
      return;
    }

    const body = `${message}\n\n— ${name} (${email})`;
    setToast({ t: "Message ready", s: "Opening your email app…" });
    setFly((k) => k + 1);
    await wait(1500);
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState("mail");
  };

  return (
    <form className="card form" onSubmit={onSubmit}>
      <EnvelopeIdle />
      {fly > 0 && <MailSend key={fly} toast={toast.t} sub={toast.s} />}
      {state === "sent" && (
        <div className="form-success">
          <Icon name="check" /> Thanks — your message has been sent. I usually reply within a day.
        </div>
      )}
      {state === "mail" && (
        <div className="form-success">
          <Icon name="mail" /> Your email app should open with the message ready to send. If it doesn&apos;t, write to{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </div>
      )}
      {state === "error" && (
        <div className="form-success err">
          <Icon name="x" /> Something went wrong. Please email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> directly.
        </div>
      )}
      <div className="form-row">
        <div className="field">
          <label htmlFor="nm">Name</label>
          <input id="nm" name="name" type="text" required placeholder="Your name" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="em">Email</label>
          <input id="em" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="sj">Subject</label>
        <input id="sj" name="subject" type="text" placeholder="Project enquiry" />
      </div>
      <div className="field">
        <label htmlFor="ms">Message</label>
        <textarea id="ms" name="message" required placeholder="Tell me about your project…" />
      </div>
      <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send Message"} <Icon name="send" />
      </button>
    </form>
  );
}
