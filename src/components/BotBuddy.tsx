"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bot } from "./Bot";
import { BotChat, type Mood, type Msg } from "./BotChat";
import { Icon } from "./icons";
import { downOnScreen, lowestEdge, type Edge } from "@/lib/tilt";

const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* private mode */ } },
};

type Engine = { settle: () => void; toChat: () => void; place: () => void; calm: (on: boolean) => void; feel: () => void; covers: () => boolean };

/** iPhones ask before a page may read the tilt, and only from a tap. */
type AskTilt = { requestPermission?: () => Promise<"granted" | "denied"> };
const askTilt = () => (typeof DeviceOrientationEvent === "undefined" ? undefined : (DeviceOrientationEvent as unknown as AskTilt).requestPermission);

/** How far the robot is turned on each edge, so that its feet are on it. */
const TURN: Record<Edge, number> = { bottom: 0, left: 90, top: 180, right: -90 };
/** From each edge towards the middle of the screen. */
const INWARD: Record<Edge, [number, number]> = { bottom: [0, -1], left: [1, 0], top: [0, 1], right: [-1, 0] };
const EDGES = Object.keys(TURN) as Edge[];
const KEYS: Record<string, Edge> = { ArrowDown: "bottom", ArrowLeft: "left", ArrowUp: "top", ArrowRight: "right" };

/**
 * The robot that lives on every page. It walks along the edges of the screen, runs when the page is scrolled or swiped,
 * falls to whichever edge is lowest when the phone is turned, and opens the chat when tapped. It can be dragged, or moved with
 * the arrow keys. It is always fully on the screen: it rests where it covers nothing, else where it covers the least text, and
 * never on a button, link or field. On a phone it stays on the bottom edge.
 */
export function BotBuddy() {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [enter, setEnter] = useState<"pick" | "call">("pick");
  const [say, setSay] = useState("");
  const [mood, setMood] = useState<Mood>("idle");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [calm, setCalm] = useState(false);
  const [canAsk, setCanAsk] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const engine = useRef<Engine | null>(null);
  const openRef = useRef(false);
  const calmRef = useRef(false);
  const quiet = useRef(false);
  const sayTimer = useRef(0);

  const speak = useCallback((text: string, ms = 3600) => {
    if (openRef.current || quiet.current) return;
    setSay(text);
    clearTimeout(sayTimer.current);
    sayTimer.current = window.setTimeout(() => setSay(""), ms);
  }, []);

  useEffect(() => {
    store.set("bot:hidden", null); // an earlier version let visitors hide the robot for good
    calmRef.current = !!store.get("bot:calm");
    setCalm(calmRef.current);
    setCanAsk(!!askTilt() && !store.get("bot:tilt") && matchMedia("(pointer: coarse)").matches);
    setReady(true);
    const call = () => {
      setEnter("call");
      setOpen(true);
    };
    window.addEventListener("bot:call", call);
    return () => window.removeEventListener("bot:call", call);
  }, []);

  // ───────────── movement
  useEffect(() => {
    const el = root.current, stage = el?.parentElement;
    if (!ready || !el || !stage) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const V = () => stage.clientWidth;
    const H = () => stage.clientHeight;
    const W = () => el.offsetWidth;
    const D = () => el.offsetHeight;
    /** The top edge is the underside of the site's header. */
    const T = () => Math.min(120, Math.max(0, document.querySelector(".nav-in")?.getBoundingClientRect().bottom ?? 72)) + 4;
    const flat = (e: Edge) => e === "bottom" || e === "top";
    /** On a small screen the robot has one place, the bottom, where a thumb finds it. */
    const small = () => Math.min(V(), H()) < 600 || V() < 700;
    /** First place along an edge, and how much room there is to walk. */
    const start = (e: Edge) => (flat(e) ? 8 : T() + 8);
    const span = (e: Edge) => Math.max(1, (flat(e) ? V() : H() - T()) - W() - 16);
    const clamp = (e: Edge, p: number) => Math.max(start(e), Math.min(start(e) + span(e), p));
    /** Middle of the robot when it stands at p on an edge, sunk that many pixels out of the screen. */
    const spot = (e: Edge, p: number, sink = 0) => {
      const mid = p + W() / 2, deep = D() / 2 + 4 - sink;
      if (e === "bottom") return { x: mid, y: H() - deep };
      if (e === "top") return { x: mid, y: T() + deep - 4 };
      return { x: e === "left" ? deep : V() - deep, y: mid };
    };
    /** The place along an edge that is level with a point. */
    const along = (e: Edge, at: { x: number; y: number }) => (flat(e) ? at.x : at.y) - W() / 2;

    type Jump = { edge: Edge; p: number; sink: number; from: { x: number; y: number }; a0: number; a1: number; t: number; dur: number };
    const s = {
      edge: "bottom" as Edge, p: -W() - 10, tp: 0, v: 0, sink: 0, tsink: 0, at: { x: 0, y: 0 }, a: 0,
      jump: null as Jump | null, boost: 1, ph: 0, raf: 0, last: 0,
      hold: false, typing: false, scrolling: false, keys: false, hi: false, tilt: false, drag: false,
      arrive: null as null | (() => void),
    };
    s.tp = s.p;
    s.at = spot("bottom", s.p);
    let idle = 0, stroll = 0, hello = 0;
    const busy = () => openRef.current || s.hold || s.typing || s.drag;

    /** Middle and half size of a message w by h, next to the robot when its middle is at a point on an edge. */
    const words = (at: { x: number; y: number }, e: Edge, w: number, h: number) => {
      const [nx, ny] = INWARD[e], turn = s.tilt ? TURN[e] : 0;
      const side = !flat(e) && !turn, swap = Math.abs(turn) === 90;
      const hx = (swap ? h : w) / 2, hy = (swap ? w : h) / 2;
      const out = D() / 2 + 6 + (side ? w : h) / 2;
      return {
        x: Math.max(hx + 8, Math.min(V() - hx - 8, at.x + nx * out)),
        y: Math.max(T() + hy, Math.min(H() - hy - 8, at.y + ny * out)),
        hx, hy, turn,
      };
    };
    const draw = () => {
      el.style.transform = `translate3d(${(s.at.x - W() / 2).toFixed(1)}px,${(s.at.y - D() / 2).toFixed(1)}px,0) rotate(${s.a.toFixed(1)}deg)`;
      const b = bubble.current;
      if (!b) return;
      // the words stay level with the page, or with the phone once it has told us which way is down
      const { x, y, turn } = words(s.at, s.jump?.edge ?? s.edge, b.offsetWidth, b.offsetHeight);
      b.style.transform = `translate3d(${(x - b.offsetWidth / 2).toFixed(1)}px,${(y - b.offsetHeight / 2).toFixed(1)}px,0) rotate(${turn}deg)`;
    };
    const step = (now: number) => {
      // a slow frame can carry a time from before the start, and a negative step would throw the robot off the screen
      const dt = Math.max(0, Math.min(0.05, (now - s.last) / 1000));
      s.last = now;
      let moving: boolean;
      const j = s.jump;
      if (j) {
        // it falls: faster and faster, then one small bounce
        j.t = Math.min(1, j.t + dt / j.dur);
        const b = (j.t - 0.76) / 0.24;
        const k = b < 0 ? (j.t / 0.76) ** 2 : 1 - 0.28 * b * (1 - b);
        const to = spot(j.edge, j.p, j.sink);
        s.at = { x: j.from.x + (to.x - j.from.x) * k, y: j.from.y + (to.y - j.from.y) * k };
        s.a = j.a0 + (j.a1 - j.a0) * Math.min(1, j.t / 0.76);
        moving = j.t < 1;
        if (!moving) Object.assign(s, { edge: j.edge, p: j.p, tp: j.p, v: 0, sink: j.sink, tsink: j.sink, a: TURN[j.edge], jump: null });
        el.classList.toggle("fall", moving);
        el.classList.remove("run");
        el.style.setProperty("--lean", "0deg");
      } else {
        const d = s.tp - s.p;
        const max = (V() < 700 ? 150 : 210) * s.boost;
        s.v += (Math.sign(d) * Math.min(max, Math.abs(d) * 5) - s.v) * Math.min(1, dt * 10);
        s.p += s.v * dt;
        s.sink += (s.tsink - s.sink) * Math.min(1, dt * 7);
        s.boost += (1 - s.boost) * Math.min(1, dt * 1.5);
        const walking = Math.abs(d) > 1.5 || Math.abs(s.v) > 14;
        moving = walking || Math.abs(s.tsink - s.sink) > 0.5;
        if (!walking) {
          s.p = s.tp;
          s.v = 0;
        }
        if (!moving) s.sink = s.tsink;
        s.at = spot(s.edge, s.p, s.sink);
        s.a = TURN[s.edge];
        // seen from the robot, walking right is the other way round on the top and right edges
        const own = s.edge === "bottom" || s.edge === "left" ? 1 : -1;
        el.classList.toggle("run", walking && Math.abs(s.v) > 18);
        el.style.setProperty("--lean", `${(own * Math.max(-12, Math.min(12, s.v / 28))).toFixed(1)}deg`);
        if (walking) el.style.setProperty("--lx", String(own * Math.sign(s.v)));
        else el.style.removeProperty("--lx");
      }
      draw();
      hush(now);
      if (moving) s.raf = requestAnimationFrame(step);
      else {
        s.raf = 0;
        const done = s.arrive;
        s.arrive = null;
        done?.();
      }
    };
    const run = () => {
      if (s.raf) return;
      s.last = performance.now();
      s.raf = requestAnimationFrame(step);
    };
    const go = (p: number, boost = 1, arrive: null | (() => void) = null, sink = 0) => {
      s.tp = p;
      s.tsink = sink;
      s.arrive = arrive;
      if (still) {
        s.p = p;
        s.sink = sink;
        s.at = spot(s.edge, p, sink);
        s.a = TURN[s.edge];
        draw();
        arrive?.();
        return;
      }
      s.boost = Math.max(s.boost, boost);
      run();
    };
    /** Fall to a place on another edge. */
    const jumpTo = (edge: Edge, p: number, sink = 0, arrive: null | (() => void) = null) => {
      if (still) {
        s.edge = edge;
        go(p, 1, arrive, sink);
        return;
      }
      const to = spot(edge, p, sink);
      const far = Math.hypot(to.x - s.at.x, to.y - s.at.y);
      const a0 = s.a;
      let turn = (TURN[edge] - a0) % 360;
      if (turn > 180) turn -= 360;
      if (turn < -180) turn += 360;
      s.arrive = arrive;
      s.jump = { edge, p, sink, from: { ...s.at }, a0, a1: a0 + turn, t: 0, dur: 0.45 + Math.min(0.5, far / 1600) };
      run();
    };

    /**
     * Rectangles behind the strip along an edge: controls, and everything else worth reading or seeing. A control as wide as the
     * page still works with a robot on its empty end, so there the words and icons in it are what counts.
     */
    const blocks = (e: Edge, above = 0) => {
      const depth = D() + above, w = V(), h = H();
      const l = e === "right" ? w - depth : 0, r = e === "left" ? depth : w;
      const t = e === "bottom" ? h - depth : T(), b = e === "top" ? T() + depth : h;
      // rows close enough together that a one-line link can't slip between two of them
      const cell = !flat(e) ? D() / 3 : w < 700 ? 24 : 44, row = 10;
      const out: { rect: DOMRect; control: boolean; wide?: boolean }[] = [];
      const seen = new Set<Element>(), seenControls = new Set<Element>();
      const look = (x: number, y: number) => {
        const hit = document.elementsFromPoint(x, y).find((n) => !n.closest(".bb-stage,.bc,.nav"));
        if (!hit || seen.has(hit)) return;
        seen.add(hit);
        const control = hit.closest("a,button,input,textarea,select,label,[role=button],[role=tab]");
        const box = control?.getBoundingClientRect();
        const wide = !!box && (box.width > w * 0.55 || box.width * box.height > 14000);
        if (box && !seenControls.has(control!)) out.push({ rect: box, control: true, wide });
        if (control) seenControls.add(control);
        if (box && !wide) return;
        const solid = hit.closest("img,picture,video,canvas") ?? (box && hit !== control ? hit.closest("svg") : null);
        if (solid) {
          out.push({ rect: solid.getBoundingClientRect(), control: !!box });
          return;
        }
        for (const n of hit.childNodes) {
          if (n.nodeType !== 3 || !n.textContent?.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          for (const rect of range.getClientRects()) out.push({ rect, control: !!box });
        }
      };
      for (let y = t + 4; y < b; y += row) for (let x = l + 6; x < r; x += cell) look(x, y);
      return out.filter(({ rect: q }) => q.bottom > t && q.top < b && q.right > l && q.left < r);
    };
    /** The places the robot can stand on an edge. */
    const places = (e: Edge) => Array.from({ length: 29 }, (_, i) => start(e) + (span(e) * i) / 28);
    const behind = (e: Edge, p: number, q: DOMRect) => (flat(e) ? q.right > p + 2 && q.left < p + W() - 2 : q.bottom > p + 2 && q.top < p + W() - 2);
    /** Those with nothing behind them. */
    const freeSpots = (e: Edge) => {
      const b = blocks(e);
      return places(e).filter((p) => !b.some(({ rect }) => behind(e, p, rect)));
    };
    /** Whether a box with this middle and half size is on top of a button, link or field. */
    const onControl = (x: number, y: number, hx: number, hy: number) => {
      const across = Math.ceil((hx * 2) / 16), down = Math.ceil((hy * 2) / 10);
      for (let i = 0; i <= across; i++) for (let j = 0; j <= down; j++) {
        const hit = document.elementsFromPoint(x - hx + (hx * 2 * i) / across, y - hy + (hy * 2 * j) / down).find((n) => !n.closest(".bb-stage,.bc,.nav"));
        if (hit?.closest("a,button,input,textarea,select,label,[role=button],[role=tab]")) return true;
      }
      return false;
    };
    /** Whether a message w by h would be on top of one. */
    const wouldCover = (at: { x: number; y: number }, w: number, h: number, e: Edge = s.edge) => {
      const { x, y, hx, hy } = words(at, e, w, h);
      return onControl(x, y, hx, hy);
    };
    const covers = () => !!bubble.current && wouldCover(s.at, bubble.current.offsetWidth, bubble.current.offsetHeight, s.jump?.edge ?? s.edge);
    /** While the robot or the page moves, a message that gets on top of a control goes away. */
    let looked = 0;
    const hush = (now: number) => {
      if (now - looked < 140 || !bubble.current?.hasAttribute("data-says")) return;
      looked = now;
      if (covers()) setSay("");
    };
    /** Size of the bubble with a text in it, before anyone sees it. */
    const sizeOf = (text: string) => {
      const b = bubble.current!, g = b.cloneNode() as HTMLElement, p = g.appendChild(document.createElement("p"));
      g.removeAttribute("data-says");
      p.appendChild(document.createElement("span")).textContent = text;
      p.appendChild(document.createElement("i")).className = "bb-x";
      stage.append(g);
      const size: [number, number] = [g.offsetWidth, g.offsetHeight];
      g.remove();
      return size;
    };
    /**
     * The best place to rest on an edge, near a point: on no control, over as little text as possible. Over a control at the
     * bottom of the screen it can also stand on top of it, which is often emptier.
     */
    const restAt = (e: Edge, want: number, fits: (p: number) => boolean = () => true): { p: number; sink: number } | null => {
      const HIGH = 90, b = blocks(e, e === "bottom" ? HIGH : 0), w = W(), d = D() - 6;
      let best = { p: want, sink: 0, cost: Infinity, free: false };
      for (const p of places(e)) {
        const far = Math.abs(p - want) * 0.6 + (fits(p) ? 0 : 400);
        const tops = e === "bottom" ? b.filter((q) => q.control && q.rect.bottom > H() - d && behind(e, p, q.rect)).map((q) => H() - 7 - q.rect.top) : [];
        for (const up of [0, ...tops.filter((t) => t > 0 && t <= HIGH)]) {
          const at = spot(e, p, -up), [hx, hy] = flat(e) ? [w / 2, d / 2] : [d / 2, w / 2];
          let cost = far + up * 3, free = true;
          for (const { rect: q, control, wide } of b) {
            const x = Math.min(q.right, at.x + hx) - Math.max(q.left, at.x - hx), y = Math.min(q.bottom, at.y + hy) - Math.max(q.top, at.y - hy);
            if (x <= 2 || y <= 2) continue;
            cost += x * y * (wide ? 0.3 : control ? 8 : 1);
            if (control) free = false;
          }
          if (cost < best.cost) best = { p, sink: -up, cost, free };
        }
      }
      return best.free || e === "bottom" ? best : null;
    };
    /** The first time it stops on a visit, it waves and says hi. Over a button it keeps the hello for its next stop. */
    const hiText = () => (store.get("bot:met") ? "Hi again! Ask me anything." : "Hi! I'm Safayat's robot. Tap me to chat or call.");
    const greet = () => {
      if (wouldCover(s.at, ...sizeOf(hiText()))) return;
      s.hi = false;
      el.classList.add("hi");
      speak(hiText(), 5200);
      store.set("bot:met", "1");
      try { sessionStorage.setItem("bot:hi", "1"); } catch { /* private mode */ }
      hello = window.setTimeout(() => el.classList.remove("hi"), 5200);
    };
    /** The page can move while it walks. If it ends up on a control, it looks for a better place, a few times at most. */
    let tries = 0;
    const arrived = () => {
      const [hx, hy] = flat(s.edge) ? [W() / 2 - 3, D() / 2 - 6] : [D() / 2 - 6, W() / 2 - 3];
      if (tries < 3 && onControl(s.at.x, s.at.y, hx, hy)) {
        tries++;
        return soon(300);
      }
      tries = 0;
      if (s.hi) greet();
    };
    const settle = () => {
      if (openRef.current || s.hold || s.drag || s.jump) return;
      const size = s.hi ? sizeOf(hiText()) : null;
      const rest = s.edge !== "bottom" && small() ? null : restAt(s.edge, clamp(s.edge, s.p), size ? (p) => !wouldCover(spot(s.edge, p), ...size) : undefined);
      if (rest) go(rest.p, 1.2, arrived, rest.sink);
      else fallTo("bottom");
    };
    const soon = (ms: number) => {
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        s.scrolling = false;
        settle();
      }, ms);
    };
    /** Move to an edge, near where it is now. */
    const fallTo = (e: Edge) => {
      const rest = restAt(e, clamp(e, along(e, s.at)));
      if (rest) jumpTo(e, rest.p, rest.sink, () => soon(3500));
      else fallTo("bottom");
    };
    const toChat = () => {
      s.arrive = null;
      const p = 8 + span("bottom") - (V() < 700 ? 4 : 16);
      if (s.edge !== "bottom" || s.jump) jumpTo("bottom", p);
      else go(p, 2.4);
    };
    const wander = () => {
      clearTimeout(stroll);
      stroll = window.setTimeout(() => {
        if (!document.hidden && !busy() && !s.scrolling && !s.jump && !calmRef.current) {
          // when the phone says which way is down, only the phone changes the edge
          const others = s.tilt || small() || Math.random() > 0.4 ? [] : EDGES.filter((e) => e !== s.edge && freeSpots(e).length);
          const far = freeSpots(s.edge).filter((p) => Math.abs(p - s.p) > span(s.edge) * 0.25);
          if (others.length) fallTo(others[Math.floor(Math.random() * others.length)]);
          else if (far.length) {
            go(far[Math.floor(Math.random() * far.length)], 1, arrived);
          }
        }
        wander();
      }, 8000 + Math.random() * 7000);
    };

    // scrolling and swiping push the robot along its edge; at the end it turns around
    const push = (d: number) => {
      if (busy() || s.jump) return;
      if (!s.scrolling) {
        s.scrolling = true;
        s.ph = clamp(s.edge, s.p) - start(s.edge);
      }
      soon(420);
      hush(performance.now());
      if (still || calmRef.current) return;
      s.ph += d;
      const len = span(s.edge), m = ((s.ph % (2 * len)) + 2 * len) % (2 * len);
      go(start(s.edge) + (m <= len ? m : 2 * len - m), Math.min(3, 1 + Math.abs(d) / 24));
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

    // turning the phone: the robot falls to the edge that is now lowest, and slides along it on a small tilt
    let wantEdge: Edge | null = null, wantSide = 0, since = 0, slid = 0;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null || still || calmRef.current) return;
      const down = downOnScreen(e.beta, e.gamma, screen.orientation?.angle ?? 0);
      if (!s.tilt) setCanAsk(false);
      s.tilt = true;
      const edge = small() ? "bottom" : (lowestEdge(down) ?? s.edge);
      const lean = flat(s.edge) ? down.x : -down.y;
      const side = Math.abs(lean) > 0.3 ? Math.sign(lean) : 0;
      if (edge !== wantEdge || side !== wantSide) {
        wantEdge = edge;
        wantSide = side;
        since = e.timeStamp;
        return;
      }
      if (!side) slid = 0;
      if (e.timeStamp - since < 180 || busy() || s.jump) return; // wait for a steady hand
      if (edge !== s.edge) {
        slid = 0;
        s.scrolling = false;
        clearTimeout(idle);
        fallTo(edge);
      } else if (side && side !== slid && !s.scrolling) {
        slid = side;
        const spots = freeSpots(edge);
        if (!spots.length) return;
        go(side > 0 ? spots[spots.length - 1] : spots[0], 2);
      }
    };
    const feel = () => {
      removeEventListener("deviceorientation", onTilt);
      addEventListener("deviceorientation", onTilt);
    };

    // picking it up and dropping it
    let grab: { id: number; x: number; y: number; dx: number; dy: number } | null = null, dropped = 0;
    const handle = btn.current!;
    const onGrab = (e: PointerEvent) => {
      if (e.button || openRef.current) return;
      grab = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: s.at.x - e.clientX, dy: s.at.y - e.clientY };
      handle.setPointerCapture(e.pointerId); // a quick mouse leaves the robot before the first move arrives
    };
    const onDrag = (e: PointerEvent) => {
      if (!grab || e.pointerId !== grab.id) return;
      if (!s.drag) {
        if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) < 8) return;
        s.drag = true;
        cancelAnimationFrame(s.raf);
        clearTimeout(idle);
        Object.assign(s, { raf: 0, jump: null, arrive: null, v: 0, scrolling: false });
        el.classList.remove("run", "fall");
        el.classList.add("held");
      }
      s.at = {
        x: Math.max(W() / 2, Math.min(V() - W() / 2, e.clientX + grab.dx)),
        y: Math.max(T() + D() / 2, Math.min(H() - D() / 2, e.clientY + grab.dy)),
      };
      draw();
    };
    const onDrop = () => {
      grab = null;
      if (!s.drag) return;
      s.drag = false;
      s.hold = false;
      dropped = performance.now();
      el.classList.remove("held");
      const gap: Record<Edge, number> = { bottom: H() - s.at.y, top: s.at.y - T(), left: s.at.x, right: V() - s.at.x };
      fallTo(small() ? "bottom" : s.tilt ? (wantEdge ?? s.edge) : EDGES.reduce((a, b) => (gap[b] < gap[a] ? b : a)));
    };
    // letting go is not a tap
    const onClick = (e: MouseEvent) => {
      if (performance.now() - dropped < 350) e.stopPropagation();
    };
    const onArrow = (e: KeyboardEvent) => {
      const edge = KEYS[e.key];
      if (!edge || openRef.current || small()) return;
      e.preventDefault();
      if (edge !== s.edge && !s.jump) fallTo(edge);
    };

    // while someone fills in a form the robot doesn't walk about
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
        soon(400);
      }
    };
    // it waits for the mouse or keyboard, so it can be clicked
    const hold = () => {
      s.hold = true;
      if (!openRef.current && !s.jump) s.tp = s.p + s.v * 0.08;
    };
    const letGo = () => { s.hold = s.keys && el.contains(document.activeElement); };
    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse") hold(); };
    const onFocus = () => { if (s.keys) hold(); };
    const onKey = () => { s.keys = true; };
    const onPress = () => { s.keys = false; };
    const onResize = () => {
      if (openRef.current) return toChat();
      // a smaller screen must not leave it outside, even while it is held or focused
      const inside = (e: Edge, p: number) => Math.min(p, start(e) + span(e));
      if (s.jump) s.jump.p = inside(s.jump.edge, s.jump.p);
      if (s.jump || s.drag) return;
      s.p = inside(s.edge, s.p);
      s.tp = inside(s.edge, s.tp);
      s.at = spot(s.edge, s.p, s.sink);
      draw();
      push(0);
    };

    draw();
    // walk in from the left, once the page has had a moment to load
    try { s.hi = !sessionStorage.getItem("bot:hi"); } catch { s.hi = true; }
    hello = window.setTimeout(() => (openRef.current ? toChat() : settle()), s.hi ? 1500 : 500);
    if (!still) wander();
    if (!still && matchMedia("(pointer: coarse)").matches) feel();

    engine.current = {
      settle, toChat, place: draw, feel, covers,
      calm: (on) => {
        calmRef.current = on;
        if (on) s.tilt = false;
      },
    };
    // pictures and filters that arrive late move the page under it
    let tall = 0;
    const grown = new ResizeObserver(() => {
      const now = document.body.offsetHeight;
      if (tall && Math.abs(now - tall) > 8 && !busy() && !s.scrolling && !s.jump) soon(600);
      tall = now;
    });
    grown.observe(document.body);
    const off = new AbortController();
    const on = { signal: off.signal }, light = { signal: off.signal, passive: true };
    addEventListener("scroll", onScroll, light);
    addEventListener("touchstart", onTouch, light);
    addEventListener("touchmove", onSwipe, light);
    addEventListener("resize", onResize, on);
    addEventListener("keydown", onKey, { ...on, capture: true });
    addEventListener("pointerdown", onPress, { ...on, capture: true });
    document.addEventListener("focusin", onFocusIn, on);
    document.addEventListener("focusout", onFocusOut, on);
    el.addEventListener("pointerenter", onEnter, on);
    el.addEventListener("pointerleave", letGo, on);
    el.addEventListener("focusin", onFocus, on);
    el.addEventListener("focusout", letGo, on);
    handle.addEventListener("pointerdown", onGrab, on);
    handle.addEventListener("pointermove", onDrag, on);
    handle.addEventListener("pointerup", onDrop, on);
    handle.addEventListener("pointercancel", onDrop, on);
    handle.addEventListener("click", onClick, on);
    handle.addEventListener("keydown", onArrow, on);
    return () => {
      engine.current = null;
      grown.disconnect();
      off.abort();
      removeEventListener("deviceorientation", onTilt);
      cancelAnimationFrame(s.raf);
      clearTimeout(idle);
      clearTimeout(stroll);
      clearTimeout(hello);
    };
  }, [ready, speak]);

  // the bubble's width changes with its text, so place it again; it never covers a button
  useEffect(() => {
    engine.current?.place();
    if (say && engine.current?.covers()) setSay("");
  }, [say]);

  useEffect(() => {
    const was = openRef.current;
    openRef.current = open;
    if (open) {
      setSay("");
      engine.current?.toChat();
    } else if (was) engine.current?.settle();
  }, [open, ready]);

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
    if (!ready) return;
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
  }, [path, ready, speak]);

  const close = useCallback(() => {
    setOpen(false);
    setEnter("pick");
    btn.current?.focus({ preventScroll: true });
  }, []);
  /** Still, but never gone: it stands where it is until someone wants it to walk again. */
  const toggleCalm = useCallback(() => {
    const on = !calmRef.current;
    store.set("bot:calm", on ? "1" : null);
    engine.current?.calm(on);
    setCalm(on);
  }, []);
  /** Called from a tap, which iPhones need. After the first yes it is asked again on each visit without a prompt. */
  const allowTilt = useCallback(async () => {
    const answer = await askTilt()?.call(DeviceOrientationEvent).catch(() => "denied" as const);
    setCanAsk(false);
    if (answer !== "granted") return store.set("bot:tilt", null);
    store.set("bot:tilt", "1");
    engine.current?.feel();
  }, []);

  if (!ready) return null;
  return (
    <>
      {open && (
        <BotChat
          msgs={msgs} setMsgs={setMsgs} onMood={setMood} onClose={close}
          calm={calm} onCalm={toggleCalm} onTilt={canAsk && !calm ? allowTilt : undefined} enter={enter}
        />
      )}
      <div className="bb-stage">
        {/* the engine adds its own classes here (run, fall, held, hi), so React keeps to data attributes */}
        <div className="bb" data-mood={mood} ref={root}>
          <button
            ref={btn}
            type="button"
            className="bb-btn"
            aria-label={open ? "Close the chat with Safayat's robot" : "Talk to Safayat's robot"}
            aria-expanded={open}
            onClick={() => {
              if (store.get("bot:tilt")) void allowTilt();
              if (open) close();
              else setOpen(true);
            }}
          >
            <Bot />
          </button>
        </div>
        <div className="bb-say" data-says={say ? "" : undefined} ref={bubble}>
          <p>
            <span aria-hidden="true">{say}</span>
            {say && (
              <button
                type="button"
                className="bb-x"
                aria-label="Close this message"
                onClick={() => {
                  quiet.current = true;
                  setSay("");
                }}
              >
                <Icon name="x" />
              </button>
            )}
          </p>
        </div>
      </div>
    </>
  );
}
