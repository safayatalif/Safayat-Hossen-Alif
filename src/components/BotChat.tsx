"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { isBangla, preparedAnswer } from "@/lib/bot-answers";
import { Icon } from "./icons";

export type Msg = { role: "user" | "bot"; text: string };
export type Mood = "idle" | "think" | "talk";

const STARTERS = ["Who is Safayat?", "Show me the best projects", "What can Safayat build for me?", "সাফায়াত কী নিয়ে কাজ করেন?"];
const PATH = /(\/(?:about|experience|services|projects|tech|blog|contact)(?:\/[a-z0-9-]+)?(?![a-z0-9/-]))/g;

/** Site paths in an answer become links; everything else stays plain text. */
function withLinks(text: string, onGo: () => void): ReactNode[] {
  return text.split(PATH).map((part, i) =>
    i % 2 ? <Link key={i} href={part} onClick={onGo}>{part}</Link> : part,
  );
}

export function BotChat({
  msgs, setMsgs, onMood, onClose, calm, onCalm, onTilt,
}: {
  msgs: Msg[];
  setMsgs: (f: (m: Msg[]) => Msg[]) => void;
  onMood: (m: Mood) => void;
  onClose: () => void;
  calm: boolean;
  onCalm: () => void;
  /** iPhone only: asks for permission to read the tilt */
  onTilt?: () => void;
}) {
  const [ai, setAi] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [voice, setVoice] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [note, setNote] = useState("");
  const [draft, setDraft] = useState("");
  /** words of the newest answer shown so far; null once it is all there */
  const [shown, setShown] = useState<number | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const alive = useRef(true);

  /** With a mouse, straight to typing. On a phone the box itself, so the keyboard stays down. */
  const focusIn = () => (matchMedia("(hover:hover)").matches ? input.current : box.current)?.focus({ preventScroll: true });

  useEffect(() => {
    alive.current = true;
    setCanSpeak("speechSynthesis" in window);
    window.speechSynthesis?.getVoices(); // the browser loads its voices on first ask
    focusIn();
    fetch("/api/bot")
      .then((r) => (r.ok ? r.json() : { ai: false }))
      .then((d) => alive.current && setAi(!!d.ai))
      .catch(() => alive.current && setAi(false));
    return () => {
      alive.current = false;
      window.speechSynthesis?.cancel();
      onMood("idle");
    };
  }, [onMood]);

  // phone keyboards cover the bottom of the page: lift the chat above them
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const fit = () => {
      const covered = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      box.current?.classList.toggle("kb", covered > 100);
      box.current?.style.setProperty("--kb", `${covered}px`);
      box.current?.style.setProperty("--vvh", `${vv.height}px`);
    };
    fit();
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
    };
  }, []);

  const last = msgs.at(-1);
  const words = last?.role === "bot" ? last.text.split(/(?<=\s)/) : [];

  // the robot "says" the newest answer word by word
  useEffect(() => {
    if (shown === null) return;
    if (shown >= words.length) {
      setShown(null);
      if (!window.speechSynthesis?.speaking) onMood("idle");
      return;
    }
    const t = setTimeout(() => setShown(shown + 1), 45);
    return () => clearTimeout(t);
  }, [shown, words.length, onMood]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs, shown, busy]);

  const speak = (text: string) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const lang = isBangla(text) ? "bn" : "en";
    const v = synth.getVoices().filter((x) => x.lang.toLowerCase().startsWith(lang));
    if (lang === "bn" && !v.length) {
      setNote("This device has no Bangla voice, so I'll write instead.");
      return;
    }
    setNote("");
    const u = new SpeechSynthesisUtterance(text.replace(/\/([a-z]+)(?:\/[a-z0-9-]+)?/g, "$1"));
    u.lang = v[0]?.lang ?? (lang === "bn" ? "bn-BD" : "en-US");
    if (v.length) u.voice = v.find((x) => x.default) ?? v[0];
    u.pitch = 1.25;
    u.onstart = () => alive.current && onMood("talk");
    u.onend = () => alive.current && onMood("idle");
    synth.speak(u);
  };

  const ask = async (q: string) => {
    const text = q.trim().slice(0, 400);
    if (!text || busy) return;
    window.speechSynthesis?.cancel();
    const next: Msg[] = [...msgs, { role: "user", text }];
    setMsgs(() => next);
    setDraft("");
    setNote("");
    setShown(null);
    setBusy(true);
    onMood("think");
    let answer = "";
    if (ai !== false) {
      try {
        const r = await fetch("/api/bot", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages: next.slice(-8) }),
        });
        if (r.ok) answer = (await r.json()).text;
      } catch {
        /* offline: the prepared answer below still works */
      }
    } else {
      await new Promise((r) => setTimeout(r, 450));
    }
    answer ||= preparedAnswer(text);
    setMsgs((m) => [...m, { role: "bot", text: answer }]);
    if (!alive.current) return;
    setBusy(false);
    onMood("talk");
    setShown(matchMedia("(prefers-reduced-motion: reduce)").matches ? 1e6 : 0);
    if (voice) speak(answer);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(draft);
  };

  const onGo = () => {
    if (window.innerWidth <= 900) onClose();
  };

  return (
    <div
      ref={box}
      className="bc"
      role="dialog"
      aria-label="Chat with Safayat's robot"
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div className="bc-top">
        <span className="bc-opts">
          <button type="button" className="bc-opt" onClick={onCalm}>{calm ? "Walk around" : "Stay still"}</button>
          {onTilt && <button type="button" className="bc-opt" onClick={onTilt}>Move when I tilt</button>}
        </span>
        {canSpeak && (
          <button
            type="button"
            className="bc-ic"
            aria-pressed={voice}
            aria-label="Read answers aloud"
            title="Read answers aloud"
            onClick={() => {
              const on = !voice;
              setVoice(on);
              if (on && last?.role === "bot") speak(last.text);
              if (!on) {
                window.speechSynthesis.cancel();
                setNote("");
                onMood("idle");
              }
            }}
          >
            <Icon name={voice ? "volume" : "volumeOff"} />
          </button>
        )}
        <button type="button" className="bc-ic" aria-label="Close chat" onClick={onClose}><Icon name="x" /></button>
      </div>

      <div className="bc-log" ref={log} tabIndex={0} aria-label="Conversation">
        <p className="bc-b">Hi! I&apos;m Safayat&apos;s robot. Ask me about the work, the skills or how to start a project.</p>
        {msgs.map((m, i) => {
          if (m.role === "user") return <p key={i} className="bc-u">{m.text}</p>;
          const live = i === msgs.length - 1 && shown !== null;
          return <p key={i} className="bc-b">{live ? words.slice(0, shown).join("") : withLinks(m.text, onGo)}</p>;
        })}
        {busy && <p className="bc-wait" aria-label="Thinking"><i /></p>}
        {!msgs.length && (
          <div className="bc-start">
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => { focusIn(); void ask(s); }}>{s}</button>
            ))}
          </div>
        )}
      </div>
      <div className="sr-only" aria-live="polite">{last?.role === "bot" ? last.text : ""}</div>

      <form className="bc-form" onSubmit={submit}>
        <input
          ref={input}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={400}
          placeholder="Ask about Safayat…"
          aria-label="Your question"
          autoComplete="off"
          enterKeyHint="send"
        />
        <button type="submit" className="bc-ic" aria-label="Send" disabled={busy || !draft.trim()}><Icon name="send" /></button>
      </form>
      <p className="bc-note">
        {note || (ai
          ? "I'm a bot and can be wrong. Answers use Google's Gemini, and Google may read and use what you type, so leave out private details."
          : "I'm a bot. My answers come from this site.")}
      </p>
    </div>
  );
}
