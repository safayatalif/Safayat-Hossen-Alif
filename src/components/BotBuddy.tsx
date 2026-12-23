"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bot } from "./Bot";
import { BotChat, type Mood, type Msg } from "./BotChat";
import { Icon } from "./icons";

const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* private mode */ } },
};

type Engine = { settle: () => void; toChat: () => void; place: () => void };

/**
 * The robot that lives on every page. It walks along the bottom of the screen, runs when the page is scrolled or swiped,
 * greets visitors, and opens the chat when tapped. It rests only where it covers no text, picture or button;
 * with no free spot it leans in from the side of the screen.
 */
export function BotBuddy() {
  const path = usePathname();
  const [state, setState] = useState<"wait" | "on" | "hidden">("wait");
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const engine = useRef<Engine | null>(null);
  const openRef = useRef(false);
  const sayTimer = useRef(0);

  const speak = useCallback((text: string, ms = 3600) => {
    if (openRef.current) return;
    setSay(text);
    clearTimeout(sayTimer.current);
    sayTimer.current = window.setTimeout(() => setSay(""), ms);
  }, []);

  useEffect(() => {
    setState(store.get("bot:hidden") ? "hidden" : "on");
    const call = () => {
      store.set("bot:hidden", null);
      setState("on");
      setOpen(true);
    };
    window.addEventListener("bot:open", call);
    return () => window.removeEventListener("bot:open", call);
  }, []);

  // ───────────── movement
  useEffect(() => {
    const el = root.current;
    if (state !== "on" || !el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vw = () => document.documentElement.clientWidth;
    const span = () => Math.max(1, vw() - el.offsetWidth - 16);
    const s = { x: -el.offsetWidth - 10, tx: 0, v: 0, boost: 1, ph: 0, raf: 0, last: 0, hold: false, typing: false, scrolling: false, keys: false, hi: false, arrive: null as null | (() => void) };
    s.tx = s.x;
    let idle = 0, stroll = 0, hello = 0;

    const draw = () => {
      el.style.transform = `translate3d(${s.x.toFixed(1)}px,0,0)`;
      const half = (bubble.current?.offsetWidth ?? 0) / 2;
      const mid = s.x + el.offsetWidth / 2;
      const to = Math.max(half + 8, Math.min(vw() - half - 8, mid));
      el.style.setProperty("--bx", `${(to - mid).toFixed(1)}px`);
    };
    const step = (now: number) => {
      // a slow frame can carry a time from before the start, and a negative step would throw the robot off the screen
      const dt = Math.max(0, Math.min(0.05, (now - s.last) / 1000));
      s.last = now;
      const d = s.tx - s.x;
      const max = (vw() < 700 ? 150 : 210) * s.boost;
      s.v += (Math.sign(d) * Math.min(max, Math.abs(d) * 5) - s.v) * Math.min(1, dt * 10);
      s.x += s.v * dt;
      s.boost += (1 - s.boost) * Math.min(1, dt * 1.5);
      const moving = Math.abs(d) > 1.5 || Math.abs(s.v) > 14;
      if (!moving) {
        s.x = s.tx;
        s.v = 0;
      }
      el.classList.toggle("run", moving && Math.abs(s.v) > 18);
      el.style.setProperty("--lean", `${Math.max(-12, Math.min(12, s.v / 28)).toFixed(1)}deg`);
      if (moving) el.style.setProperty("--lx", Math.sign(s.v).toString());
      else el.style.removeProperty("--lx");
      draw();
      if (moving) s.raf = requestAnimationFrame(step);
      else {
        s.raf = 0;
        const done = s.arrive;
        s.arrive = null;
        done?.();
      }
    };
    const go = (x: number, boost = 1, arrive: null | (() => void) = null) => {
      s.tx = x;
      s.arrive = arrive;
      if (still) {
        s.x = x;
        draw();
        arrive?.();
        return;
      }
      s.boost = Math.max(s.boost, boost);
      if (!s.raf) {
        s.last = performance.now();
        s.raf = requestAnimationFrame(step);
      }
    };

    /** Rectangles of the text, pictures and controls behind the strip the robot walks on. */
    const blocks = () => {
      const h = innerHeight, top = h - el.offsetHeight, w = vw();
      const out: DOMRect[] = [];
      const seen = new Set<Element>();
      const cell = w < 700 ? 24 : 44;
      for (const y of [top + 4, top + el.offsetHeight * 0.35, top + el.offsetHeight * 0.68, h - 5]) {
        for (let x = 6; x < w; x += cell) {
          const hit = document.elementsFromPoint(x, y).find((n) => !n.closest(".bb-stage,.bc"));
          if (!hit || seen.has(hit)) continue;
          seen.add(hit);
          const solid = hit.closest("a,button,input,textarea,select,label,img,picture,video,canvas,[role=button]");
          if (solid) {
            out.push(solid.getBoundingClientRect());
            continue;
          }
          for (const n of hit.childNodes) {
            if (n.nodeType !== 3 || !n.textContent?.trim()) continue;
            const r = document.createRange();
            r.selectNodeContents(n);
            out.push(...r.getClientRects());
          }
        }
      }
      return out.filter((r) => r.bottom > top && r.top < h);
    };
    const freeSpots = () => {
      const b = blocks(), w = el.offsetWidth, spots: number[] = [];
      for (let i = 0; i <= 28; i++) {
        const x = 8 + (span() * i) / 28;
        if (!b.some((r) => r.right > x + 2 && r.left < x + w - 2)) spots.push(x);
      }
      return spots;
    };
    const peek = () => {
      const left = s.x + el.offsetWidth / 2 < vw() / 2;
      el.classList.add("peek", left ? "from-l" : "from-r");
      el.classList.remove(left ? "from-r" : "from-l");
      go(left ? -el.offsetWidth * 0.56 : vw() - el.offsetWidth * 0.44, 1.3, s.hi ? greet : null);
    };
    /** The first time it stops on a visit, it waves and says hi. */
    const greet = () => {
      s.hi = false;
      el.classList.add("hi");
      speak(store.get("bot:met") ? "Hi again! Ask me anything." : "Hi! I'm Safayat's robot. Tap me and ask anything.", 5200);
      store.set("bot:met", "1");
      try { sessionStorage.setItem("bot:hi", "1"); } catch { /* private mode */ }
      hello = window.setTimeout(() => el.classList.remove("hi"), 5200);
    };
    const settle = () => {
      if (openRef.current || s.hold) return;
      if (s.typing) return peek();
      const spots = freeSpots();
      if (!spots.length) return peek();
      el.classList.remove("peek");
      const near = Math.max(8, Math.min(8 + span(), s.x));
      go(spots.reduce((a, b) => (Math.abs(b - near) < Math.abs(a - near) ? b : a)), 1.2, s.hi ? greet : null);
    };
    const toChat = () => {
      el.classList.remove("peek");
      s.arrive = null;
      go(8 + span() - (vw() < 700 ? 4 : 16), 2.4);
    };
    const wander = () => {
      clearTimeout(stroll);
      stroll = window.setTimeout(() => {
        if (!document.hidden && !openRef.current && !s.hold && !s.typing && !s.scrolling) {
          const far = freeSpots().filter((x) => Math.abs(x - s.x) > span() * 0.25);
          if (far.length) {
            el.classList.remove("peek");
            go(far[Math.floor(Math.random() * far.length)]);
          }
        }
        wander();
      }, 8000 + Math.random() * 7000);
    };

    // scrolling and swiping push the robot along; at the edge it turns around
    const push = (d: number) => {
      if (openRef.current || s.hold || s.typing) return;
      if (!s.scrolling) {
        s.scrolling = true;
        s.ph = Math.max(0, Math.min(span(), s.x - 8));
      }
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        s.scrolling = false;
        settle();
      }, 420);
      if (still) return;
      el.classList.remove("peek");
      s.ph += d;
      const len = span(), m = ((s.ph % (2 * len)) + 2 * len) % (2 * len);
      go(8 + (m <= len ? m : 2 * len - m), Math.min(3, 1 + Math.abs(d) / 24));
    };
    let lastY = scrollY, tx = 0, ty = 0;
    const onScroll = () => {
      const d = scrollY - lastY;
      lastY = scrollY;
      if (d) push(Math.max(-160, Math.min(160, d)) * 0.6);
    };
    const onTouch = (e: TouchEvent) => {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    };
    const onSwipe = (e: TouchEvent) => {
      const nx = e.touches[0].clientX, ny = e.touches[0].clientY;
      if (Math.abs(nx - tx) > Math.abs(ny - ty)) push((nx - tx) * 1.1);
      tx = nx;
      ty = ny;
    };
    // while someone fills in a form the robot stays out of the way
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest("input,textarea,select") && !t.closest(".bc");
    const onFocusIn = (e: FocusEvent) => {
      if (isField(e.target)) {
        s.typing = true;
        settle();
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (isField(e.target)) {
        s.typing = false;
        clearTimeout(idle);
        idle = window.setTimeout(settle, 400);
      }
    };
    // it waits for the mouse or keyboard, so it can be clicked
    const hold = () => {
      s.hold = true;
      if (!openRef.current) s.tx = s.x + s.v * 0.08;
    };
    const letGo = () => { s.hold = s.keys && el.contains(document.activeElement); };
    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse" && !el.classList.contains("peek")) hold(); };
    const onFocus = () => { if (s.keys) hold(); };
    const onKey = () => { s.keys = true; };
    const onPress = () => { s.keys = false; };
    const onResize = () => (openRef.current ? toChat() : push(0));

    draw();
    // walk in from the left, once the page has had a moment to load
    try { s.hi = !sessionStorage.getItem("bot:hi"); } catch { s.hi = true; }
    hello = window.setTimeout(() => (openRef.current ? toChat() : settle()), s.hi ? 1500 : 500);
    if (!still) wander();

    engine.current = { settle, toChat, place: draw };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("touchstart", onTouch, { passive: true });
    addEventListener("touchmove", onSwipe, { passive: true });
    addEventListener("resize", onResize);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", letGo);
    el.addEventListener("focusin", onFocus);
    el.addEventListener("focusout", letGo);
    addEventListener("keydown", onKey, true);
    addEventListener("pointerdown", onPress, true);
    return () => {
      engine.current = null;
      cancelAnimationFrame(s.raf);
      clearTimeout(idle);
      clearTimeout(stroll);
      clearTimeout(hello);
      removeEventListener("scroll", onScroll);
      removeEventListener("touchstart", onTouch);
      removeEventListener("touchmove", onSwipe);
      removeEventListener("resize", onResize);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", letGo);
      el.removeEventListener("focusin", onFocus);
      removeEventListener("keydown", onKey, true);
      removeEventListener("pointerdown", onPress, true);
      el.removeEventListener("focusout", letGo);
    };
  }, [state, speak]);

  // the bubble's width changes with its text, so place it again
  useEffect(() => engine.current?.place(), [say]);

  useEffect(() => {
    const was = openRef.current;
    openRef.current = open;
    if (open) {
      setSay("");
      engine.current?.toChat();
    } else if (was) engine.current?.settle();
  }, [open, state]);

  // a new page puts different things behind it
  const firstPath = useRef(path);
  useEffect(() => {
    if (firstPath.current === path) return;
    firstPath.current = path;
    const t = setTimeout(() => engine.current?.settle(), 900);
    return () => clearTimeout(t);
  }, [path]);

  // some sections have their own line for the robot
  useEffect(() => {
    if (state !== "on") return;
    const done = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting || done.has(e.target) || root.current?.classList.contains("hi")) return;
        done.add(e.target);
        speak((e.target as HTMLElement).dataset.botSay!, 3000);
      }),
      { rootMargin: "-35% 0px -35% 0px" },
    );
    const t = setTimeout(() => document.querySelectorAll("[data-bot-say]").forEach((n) => io.observe(n)), 700);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [path, state, speak]);

  const close = useCallback(() => {
    setOpen(false);
    btn.current?.focus({ preventScroll: true });
  }, []);
  const hide = useCallback(() => {
    store.set("bot:hidden", "1");
    setOpen(false);
    setSay("");
    setState("hidden");
  }, []);

  if (state !== "on") return null;
  return (
    <>
      {open && <BotChat msgs={msgs} setMsgs={setMsgs} onMood={setMood} onClose={close} onHide={hide} />}
      <div className="bb-stage">
        {/* the engine adds its own classes here (run, hi, peek), so React keeps to data attributes */}
        <div className="bb" data-mood={mood} data-says={say ? "" : undefined} ref={root}>
          <span className="bb-say" ref={bubble} aria-hidden="true">{say}</span>
          <button
            ref={btn}
            type="button"
            className="bb-btn"
            aria-label={open ? "Close the chat with Safayat's robot" : "Chat with Safayat's robot"}
            aria-expanded={open}
            onClick={() => (open ? close() : setOpen(true))}
          >
            <Bot />
          </button>
          {!open && (
            <button type="button" className="bb-x" aria-label="Hide the robot" onClick={hide}><Icon name="x" /></button>
          )}
        </div>
      </div>
    </>
  );
}
