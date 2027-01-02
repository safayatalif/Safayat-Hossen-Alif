"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { isBangla, preparedAnswer } from "@/lib/bot-answers";
import { pieces, spoken, wordsOf } from "@/lib/bot-text";
import { canCall, wakeCalls, type CallLine } from "@/lib/call";
import { hush, isSaying, say, voiceFor } from "@/lib/voice";
import { BotPhone } from "./BotPhone";
import { Icon } from "./icons";
import { Wordmark } from "./LogoMark";

export type Msg = { role: "user" | "bot"; text: string };
export type Mood = "idle" | "think" | "talk";

const STARTERS = ["Who is Safayat?", "Show me the best projects", "What can Safayat build for me?", "সাফায়াত কী নিয়ে কাজ করেন?"];

/** Links in an answer open the page they name; everything else stays plain text. */
function withLinks(text: string, onGo: () => void): ReactNode[] {
  return pieces(text).map((p, i) => (typeof p === "string" ? p : <Link key={i} href={p.href} onClick={onGo}>{p.name}</Link>));
}

export function BotChat({
  msgs, setMsgs, onMood, onClose, calm, onCalm, onTilt, enter,
}: {
  msgs: Msg[];
  setMsgs: (f: (m: Msg[]) => Msg[]) => void;
  onMood: (m: Mood) => void;
  onClose: () => void;
  calm: boolean;
  onCalm: () => void;
  /** iPhone only: asks for permission to read the tilt */
  onTilt?: () => void;
  /** what it opens with: the robot up close, asking to call or chat, or straight the call when a call button on the page was pressed */
  enter: "pick" | "call";
}) {
  const [ai, setAi] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [voice, setVoice] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [note, setNote] = useState("");
  /** the robot up close, in front of the chat */
  const [front, setFront] = useState<"pick" | "call" | null>(enter === "call" && !canCall() ? null : enter);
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
    voiceFor("en"); // the browser loads its voices on first ask
    focusIn();
    fetch("/api/bot")
      .then((r) => (r.ok ? r.json() : { ai: false }))
      .then((d) => {
        if (!alive.current) return;
        setAi(!!d.ai);
        if (d.ai && canCall()) wakeCalls();
      })
      .catch(() => alive.current && setAi(false));
    return () => {
      alive.current = false;
      hush("robot");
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
  const words = last?.role === "bot" ? wordsOf(last.text) : [];

  // the robot "says" the newest answer word by word
  useEffect(() => {
    if (shown === null) return;
    if (shown >= words.length) {
      setShown(null);
      if (!isSaying("robot")) onMood("idle");
      return;
    }
    const t = setTimeout(() => setShown(shown + 1), 45);
    return () => clearTimeout(t);
  }, [shown, words.length, onMood]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs, shown, busy]);

  const speak = (text: string) => {
    hush("robot");
    const lang = isBangla(text) ? "bn" : "en";
    if (lang === "bn" && !voiceFor("bn")) {
      setNote("This device has no Bangla voice, so I'll write instead.");
      return;
    }
    setNote("");
    const rest = () => {
      if (alive.current) onMood("idle");
    };
    say("robot", {
      lang,
      text: spoken(text),
      pitch: 1.25,
      onStart: () => alive.current && onMood("talk"),
      onEnd: rest,
      onLost: rest,
      onFail: rest,
    });
  };

  const ask = async (q: string) => {
    const text = q.trim().slice(0, 400);
    if (!text || busy) return;
    hush("robot");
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

  /** Calls need Google's voice model, so they are there only for visitors who get its answers. */
  const callable = ai === true && canCall();
  const call = () => {
    hush("robot");
    setNote("");
    setShown(null);
    setFront("call");
    onMood("idle");
  };
  /** What was said stays in the chat, so the visitor can read it again or go on typing. */
  const callDone = (lines: CallLine[]) => {
    setFront(null);
    setMsgs((m) => [...m, ...lines.filter((l) => l.text.trim())]);
    requestAnimationFrame(focusIn);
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
        <Wordmark />
        {callable && (
          <button type="button" className="bc-ic bc-call" aria-label="Call the robot" title="Call the robot" disabled={busy} onClick={call}><Icon name="phone" /></button>
        )}
        {onTilt && (
          <button type="button" className="bc-ic bc-tilt" aria-label="Move the robot when I tilt the phone" title="Move the robot when I tilt the phone" onClick={onTilt}><Icon name="tilt" /></button>
        )}
        <button type="button" className="bc-ic bc-pin" aria-pressed={calm} aria-label="Keep the robot still" title={calm ? "Let the robot walk" : "Keep the robot still"} onClick={onCalm}><Icon name="pin" /></button>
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
                hush("robot");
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
        {msgs.length ? null : (
          <div className="bc-hi">
            <h2>Hi! What would you like to know?</h2>
            <p>About the work, the skills or how to start a project.</p>
          </div>
        )}
        {msgs.map((m, i) => {
          if (m.role === "user") return <p key={i} className="bc-u">{m.text}</p>;
          const live = i === msgs.length - 1 && shown !== null;
          return <p key={i} className="bc-b">{withLinks(live ? words.slice(0, shown).join("") : m.text, onGo)}</p>;
        })}
        {busy && <p className="bc-wait" aria-label="Thinking"><i /><i /><i /></p>}
        {!msgs.length && (
          <div className="bc-start">
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => { focusIn(); void ask(s); }}>{s} <Icon name="arrowRight" /></button>
            ))}
          </div>
        )}
      </div>
      <div className="sr-only" aria-live="polite">{last?.role === "bot" ? spoken(last.text) : ""}</div>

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
      {front && <BotPhone ring={front === "call"} callable={canCall() ? ai : false} onDone={callDone} onLeave={onClose} />}
      {note && <p className="bc-note" role="status">{note}</p>}
    </div>
  );
}
