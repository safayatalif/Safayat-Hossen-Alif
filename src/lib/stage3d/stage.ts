import { ATLAS, camera, LAMPS, paintOf, REACH, record, sheet, SKY } from "./frame";
import { Kit, STRIDE, type Css, type Paint, type Rects, type Scene } from "./kit";
import { clamp, mix, mix3 } from "./math";
import { meshes } from "./mesh";
import { FONT } from "./pics";
import { atRest, scroll } from "@/lib/scrolling";
import { FLOOR_FS, FLOOR_VS, SHADOW_FS, SHADOW_VS, SOLID_FS, SOLID_VS } from "./shaders";

/**
 * One hidden WebGL canvas draws every scene on the page and copies the picture into a normal canvas.
 * Only what is on the screen is drawn. On a slow device it first draws fewer pixels, then fewer frames, then stands still.
 */
const KEY = 1024, ROOM = 256;
const VARS: [keyof Css, string][] = [["ink", "--ink"], ["ac", "--ac"], ["lite", "--ac-lite"], ["dark", "--dark"], ["on", "--onDark"], ["tint", "--tint"], ["tint2", "--tint2"], ["paper", "--paper"], ["card", "--card"]];
type Gl = WebGL2RenderingContext;
type Prog = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null };
type Batch = { vao: WebGLVertexArrayObject; n: number };
type Sheet = { tex: WebGLTexture; rects: Rects; used: number };

function readCss(): Css {
  const s = getComputedStyle(document.documentElement);
  return Object.fromEntries(VARS.map(([k, v]) => {
    const h = s.getPropertyValue(v).trim();
    return [k, /^#[0-9a-f]{6}$/i.test(h) ? h : "#FFFFFF"];
  })) as Css;
}

class Engine {
  canvas = document.createElement("canvas");
  gl: Gl;
  ready = false;
  private solid!: Prog;
  private shadow!: Prog;
  private floor!: Prog;
  private batches: Batch[][] = [[], []];
  private data: WebGLBuffer[] = [];
  private keyTex!: WebGLTexture;
  private roomTex!: WebGLTexture;
  private raw!: WebGLSampler;
  private fbo!: WebGLFramebuffer;
  private empty!: WebGLVertexArrayObject;
  private sheets = new Map<string, Sheet>();
  private last: unknown = null;
  private turn = 0;
  private pen: CanvasRenderingContext2D;
  private poll: (() => boolean) | null = null;

  constructor() {
    const gl = this.canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "high-performance" });
    const pad = document.createElement("canvas");
    pad.width = pad.height = ATLAS;
    const pen = pad.getContext("2d", { willReadFrequently: false });
    if (!gl || !pen) throw new Error("no webgl2");
    this.gl = gl;
    this.pen = pen;
    this.canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.ready = false; });
    this.canvas.addEventListener("webglcontextrestored", () => { this.sheets.clear(); this.last = null; this.start(); });
    this.start();
  }

  private start() {
    const gl = this.gl;
    const slow = gl.getExtension("KHR_parallel_shader_compile");
    const make = (vs: string, fs: string) => {
      const p = gl.createProgram()!;
      const sh = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([t, src]) => {
        const s = gl.createShader(t as number)!;
        gl.shaderSource(s, src as string);
        gl.compileShader(s);
        gl.attachShader(p, s);
        return s;
      });
      gl.linkProgram(p);
      return { p, sh };
    };
    const all = [make(SHADOW_VS, SHADOW_FS), make(SOLID_VS, SOLID_FS), make(FLOOR_VS, FLOOR_FS)];
    // the browser may build these in the background, so the page never waits for them
    this.poll = () => {
      if (slow && !all.every((x) => gl.getProgramParameter(x.p, slow.COMPLETION_STATUS_KHR))) return false;
      const wrap = ({ p }: { p: WebGLProgram }): Prog => {
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "shader");
        const seen: Record<string, WebGLUniformLocation | null> = {};
        return { p, u: (n) => (n in seen ? seen[n] : (seen[n] = gl.getUniformLocation(p, n))) };
      };
      [this.shadow, this.solid, this.floor] = all.map(wrap);
      this.build();
      return true;
    };
  }

  /** true once the graphics card is ready to draw */
  warm(): boolean {
    if (this.ready) return true;
    if (this.gl.isContextLost() || !this.poll?.()) return false;
    this.poll = null;
    return (this.ready = true);
  }

  private build() {
    const gl = this.gl;
    this.data = [0, 1, 2, 3].map(() => gl.createBuffer()!);
    this.batches = meshes().map((set) => set.map((m, kind) => {
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, m.v, gl.STATIC_DRAW);
      for (const i of [0, 1]) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, 16 * i);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.data[kind]);
      for (let i = 0; i < STRIDE / 4; i++) {
        gl.enableVertexAttribArray(2 + i);
        gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, STRIDE * 4, 16 * i);
        gl.vertexAttribDivisor(2 + i, 1);
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.i, gl.STATIC_DRAW);
      return { vao, n: m.i.length };
    }));
    this.empty = gl.createVertexArray()!;
    gl.bindVertexArray(null);

    const depth = (target: number, layers: number, px: number) => {
      const t = gl.createTexture()!;
      gl.bindTexture(target, t);
      if (layers) gl.texStorage3D(target, 1, gl.DEPTH_COMPONENT24, px, px, layers);
      else gl.texStorage2D(target, 1, gl.DEPTH_COMPONENT24, px, px);
      gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(target, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
      gl.texParameteri(target, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
      return t;
    };
    gl.activeTexture(gl.TEXTURE0);
    this.keyTex = depth(gl.TEXTURE_2D, 0, KEY);
    this.roomTex = depth(gl.TEXTURE_2D_ARRAY, SKY, ROOM);
    // the same shadow map read as plain distances
    this.raw = gl.createSampler()!;
    gl.samplerParameteri(this.raw, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.samplerParameteri(this.raw, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.samplerParameteri(this.raw, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.samplerParameteri(this.raw, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.samplerParameteri(this.raw, gl.TEXTURE_COMPARE_MODE, gl.NONE);
    this.fbo = gl.createFramebuffer()!;

    for (const s of [this.solid, this.floor]) {
      gl.useProgram(s.p);
      gl.uniform1i(s.u("ink"), 0);
      gl.uniform1i(s.u("keyMap"), 1);
      gl.uniform1i(s.u("keyDepth"), 2);
      gl.uniform1i(s.u("skyMap"), 3);
      gl.uniformMatrix4fv(s.u("keyCam"), false, LAMPS.keyCam);
      gl.uniformMatrix4fv(s.u("skyCam[0]"), false, LAMPS.skyCam.flat());
      gl.uniform3fv(s.u("skyDir[0]"), LAMPS.skyDir);
      gl.uniform3fv(s.u("keyDir"), LAMPS.keyDir);
      gl.uniform1f(s.u("reach"), REACH);
    }
  }

  /** the words of a scene, printed once per theme and kept for a few scenes */
  private words(name: string, s: Scene, css: Css): Sheet {
    const id = name + css.ink;
    const had = this.sheets.get(id);
    if (had) { had.used = performance.now(); return had; }
    if (this.sheets.size > 7) {
      const [old, v] = [...this.sheets].sort((a, b) => a[1].used - b[1].used)[0];
      this.gl.deleteTexture(v.tex);
      this.sheets.delete(old);
    }
    const gl = this.gl, rects = sheet(s, this.pen, css), tex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.pen.canvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    const out = { tex, rects, used: performance.now() };
    this.sheets.set(id, out);
    return out;
  }
  forget() {
    this.sheets.forEach((s) => this.gl.deleteTexture(s.tex));
    this.sheets.clear();
  }

  private fill(list: number[][][]): number[] {
    const gl = this.gl;
    return list.map((l, k) => {
      if (l.length) {
        gl.bindBuffer(gl.ARRAY_BUFFER, this.data[k]);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(l.flat()), gl.DYNAMIC_DRAW);
      }
      return l.length;
    });
  }
  private run(prog: Prog, lod: number, counts: number[]) {
    const gl = this.gl;
    counts.forEach((c, k) => {
      if (!c) return;
      gl.uniform1i(prog.u("kind"), k);
      gl.bindVertexArray(this.batches[lod][k].vao);
      gl.drawElementsInstanced(gl.TRIANGLES, this.batches[lod][k].n, gl.UNSIGNED_SHORT, 0, c);
    });
  }

  render(kit: Kit, name: string, scene: Scene, css: Css, paint: Paint, t: number, enter: number, w: number, h: number, dx: number, dy: number) {
    const gl = this.gl;
    if (this.canvas.width < w || this.canvas.height < h) {
      this.canvas.width = Math.max(this.canvas.width, w);
      this.canvas.height = Math.max(this.canvas.height, h);
    }
    const ink = this.words(name, scene, css);
    record(kit, scene, ink.rects, paint, t, enter);
    const { eye, cam } = camera(scene, w / h, dx, dy);

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    const n = this.fill(kit.solid);

    gl.useProgram(this.shadow.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 3);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.keyTex, 0);
    gl.viewport(0, 0, KEY, KEY);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(this.shadow.u("cam"), false, LAMPS.keyCam);
    this.run(this.shadow, 1, n);
    // while the same scene goes on, a third of the room lights is refreshed per picture
    const some = this.last === scene && enter >= 1;
    gl.viewport(0, 0, ROOM, ROOM);
    for (let i = 0; i < SKY; i++) {
      if (some && i % 3 !== this.turn) continue;
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, this.roomTex, 0, i);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(this.shadow.u("cam"), false, LAMPS.skyCam[i]);
      this.run(this.shadow, 1, n);
    }
    this.turn = (this.turn + 1) % 3;
    this.last = scene;
    gl.disable(gl.POLYGON_OFFSET_FILL);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.keyTex);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.keyTex);
    gl.bindSampler(2, this.raw);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.roomTex);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, ink.tex);
    for (const s of [this.floor, this.solid]) {
      gl.useProgram(s.p);
      gl.uniformMatrix4fv(s.u("cam"), false, cam);
      gl.uniform3fv(s.u("eye"), eye);
      gl.uniform3fv(s.u("paper"), paint.paper);
    }
    this.run(this.solid, 0, n);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.useProgram(this.floor.p);
    gl.uniform3fv(this.floor.u("shade"), paint.ink.map((x) => Math.pow(x, 1 / 2.2)));
    gl.bindVertexArray(this.empty);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (kit.clear.some((l) => l.length)) {
      const g = this.fill(kit.clear);
      gl.useProgram(this.solid.p);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.FRONT);
      this.run(this.solid, 0, g);
      gl.cullFace(gl.BACK);
      this.run(this.solid, 0, g);
      gl.disable(gl.CULL_FACE);
    }
    gl.depthMask(true);
    gl.bindSampler(2, null);
    gl.bindVertexArray(null);
  }
}

let engine: Engine | null = null;
const stages = new Set<Stage>();
let raf = 0, css: Css | null = null, from: Paint | null = null, paint: Paint | null = null, fade = 1;
let quality = 1, skip = 1, frozen = false, slow = 0, before = 0, count = 0;
let calm = false;
let broken = false, waited = 0;

/** no 3D on this device, or it stopped: every picture on the page is told, so none stays empty */
function giveUp() {
  if (broken) return;
  broken = true;
  engine = null;
  [...stages].forEach((s) => s.fail());
}

function theme() {
  const now = readCss(), next = paintOf(now);
  from = paint ?? next;
  if (!paint) paint = next;
  css = now;
  fade = paint === next ? 1 : 0;
  stages.forEach((s) => (s.dirty = true));
  wake();
}
function wake() {
  if (!raf) { before = 0; raf = requestAnimationFrame(loop); }
}

/** if pictures keep coming late, ask less of the device */
function watch(now: number) {
  const gap = now - before;
  before = now;
  if (gap > 400 || gap <= 0) return;
  slow = gap > 27 * skip ? slow + 1 : Math.max(0, slow - 0.5);
  if (slow < 16) return;
  slow = 0;
  if (quality > 0.6) quality -= 0.2;
  else if (skip === 1) skip = 2;
  else if (gap > 90) frozen = true;
  stages.forEach((s) => (s.dirty = true));
}

function loop(now: number) {
  raf = 0;
  if (!engine || !css || !paint) return;
  // what is on the screen, and the first picture of what is near, so it is there when the reader arrives
  // while the page is scrolled the pictures hold still
  const live = [...stages].filter((s) => !s.drawn || (s.seen && !scroll.on));
  if (!live.length || document.hidden) return;
  try {
    if (!engine.warm()) {
      // about ten seconds without an answer from the graphics card
      if (++waited > 600) giveUp();
      else raf = requestAnimationFrame(loop);
      return;
    }
    waited = 0;
  } catch {
    giveUp();
    return;
  }
  if (++count % skip === 0) {
    if (live.some((s) => s.moving())) watch(now);
    if (fade < 1) {
      fade = Math.min(1, fade + 0.05);
      const to = paintOf(css), a = from!;
      paint = Object.fromEntries(Object.keys(to).map((k) => [k, mix3(a[k as keyof Paint], to[k as keyof Paint], fade)])) as Paint;
      live.forEach((s) => (s.dirty = true));
    }
    // moving pictures come first; of the resting ones, one is drawn per round
    let rest = 1;
    live.forEach((s) => { if (s.seen && s.moving()) s.frame(now); else if (s.dirty && rest-- > 0) s.frame(now); });
  }
  if (live.some((s) => s.dirty || s.moving()) || fade < 1) raf = requestAnimationFrame(loop);
}

let set = false;
function boot() {
  if (set) return;
  set = true;
  try { engine = new Engine(); } catch { broken = true; return; }
  calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  theme();
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.addEventListener("visibilitychange", wake);
  atRest(wake);
  const s = getComputedStyle(document.documentElement);
  FONT.sans = s.getPropertyValue("--font-space").trim() || FONT.sans;
  FONT.mono = s.getPropertyValue("--font-mono").trim() || FONT.mono;
  // the site's own fonts may arrive after the first picture
  Promise.all(["600 32px " + FONT.sans, "700 32px " + FONT.sans, "500 24px " + FONT.mono, "600 24px " + FONT.mono].map((f) => document.fonts.load(f)))
    .then(() => { engine?.forget(); stages.forEach((s) => (s.dirty = true)); wake(); })
    .catch(() => {});
}

/** One picture on the page. */
export class Stage {
  seen = false;
  drawn = false;
  dirty = true;
  private kit = new Kit();
  private g: CanvasRenderingContext2D;
  private born = 0;
  private leaving = 0;
  private next: [string, Scene] | null = null;
  private w = 0;
  private h = 0;
  private dx = 0;
  private dy = 0;
  private px = 0;
  private py = 0;
  private drag: { x: number; at: number } | null = null;
  private pull = 0;
  private off: (() => void)[] = [];
  private playing: boolean;
  /** a small picture that rests until play(true); it goes on from where it stopped */
  private rests: boolean;
  private clock = 0;
  private was = 0;
  private onFail?: () => void;
  private onReady?: () => void;
  /** the picture a page opens with is whole from the start; only one that replaces another builds itself up */
  private first = true;

  constructor(private el: HTMLCanvasElement, private name: string, private scene: Scene, o: { still?: boolean; onFail?: () => void; onReady?: () => void } = {}) {
    boot();
    if (broken) throw new Error("no 3D");
    this.onFail = o.onFail;
    this.onReady = o.onReady;
    this.rests = o.still ?? false;
    this.playing = !this.rests;
    this.clock = this.rests ? scene.still : 0;
    const g = el.getContext("2d");
    if (!g) throw new Error("no canvas");
    this.g = g;
    const ro = new ResizeObserver(() => { this.dirty = true; wake(); });
    const io = new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; if (this.seen) wake(); }, { rootMargin: "60px" });
    ro.observe(el);
    io.observe(el);
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      if (this.drag) this.pull = clamp(this.drag.at + (e.clientX - this.drag.x) * -0.28, -75, 75);
      else if (e.pointerType === "mouse") { this.px = clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1); this.py = clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1, 1); }
      wake();
    };
    const down = (e: PointerEvent) => { if (!calm && this.playing) { this.drag = { x: e.clientX, at: this.pull }; el.setPointerCapture(e.pointerId); } };
    const up = () => { this.drag = null; };
    const out = () => { this.px = this.py = 0; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", out);
    this.off.push(() => { ro.disconnect(); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("pointerleave", out); });
    stages.add(this);
    wake();
  }

  show(name: string, scene: Scene) {
    if (name === (this.next?.[0] ?? this.name)) return;
    this.next = [name, scene];
    if (!this.leaving) this.leaving = performance.now();
    this.dirty = true;
    wake();
  }
  play(on: boolean) {
    if (this.playing === on) return;
    this.playing = on;
    this.was = 0;
    this.dirty = true;
    wake();
  }
  moving() {
    return !calm && !frozen && (this.playing || this.leaving > 0);
  }
  fail() {
    this.destroy();
    this.onFail?.();
  }
  destroy() {
    this.off.forEach((f) => f());
    stages.delete(this);
  }

  frame(now: number) {
    if (!engine || !css || !paint) return;
    const go = this.moving();
    if (!go && !this.dirty) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6) * quality;
    const w = Math.round(this.el.clientWidth * ratio), h = Math.round(this.el.clientHeight * ratio);
    if (!w || !h) { this.drawn = true; return; }
    if (w !== this.w || h !== this.h) { this.el.width = this.w = w; this.el.height = this.h = h; }

    // a scene change: the old one fades, then the new one builds itself up
    let alpha = 1;
    if (this.leaving) {
      alpha = go ? 1 - (now - this.leaving) / 190 : 0;
      if (alpha <= 0) {
        [this.name, this.scene] = this.next!;
        this.next = null;
        this.leaving = 0;
        this.born = 0;
        this.first = false;
        alpha = 1;
      }
    }
    if (!this.born) this.born = now;
    const age = (now - this.born) / 1000;
    const enter = go && !this.rests && !this.first ? Math.min(1, age / 0.9) : 1;
    if (this.rests && go && this.was) this.clock += Math.min(0.1, (now - this.was) / 1000);
    this.was = now;
    const t = this.rests ? this.clock : go ? (this.first ? this.scene.still + age : Math.max(0, age - 0.3)) : this.scene.still;

    // the view leans with the mouse and with the scroll
    const b = this.el.getBoundingClientRect(), vh = window.innerHeight;
    const roll = go ? clamp((b.top + b.height / 2 - vh / 2) / vh, -1, 1) : 0;
    if (!this.drag) this.pull *= 0.94;
    this.dx = mix(this.dx, go ? this.px * -9 + roll * 16 : 0, go ? 0.08 : 1);
    this.dy = mix(this.dy, go ? this.py * 5 + roll * -5 : 0, go ? 0.08 : 1);

    engine.render(this.kit, this.name, this.scene, css, paint, t, enter, w, h, this.dx + this.pull, this.dy);
    this.g.clearRect(0, 0, w, h);
    this.g.globalAlpha = clamp(alpha);
    this.g.drawImage(engine.canvas, 0, engine.canvas.height - h, w, h, 0, 0, w, h);
    this.dirty = false;
    if (!this.drawn) { this.drawn = true; this.onReady?.(); }
  }
}
