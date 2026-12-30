import type { Css, Pic } from "./kit";

/* Drawings for labels and screens. They are printed on the 3D objects. */
type G = CanvasRenderingContext2D;
/** the page's own fonts; the browser fills in their real names */
export const FONT = { sans: "'Space Grotesk', sans-serif", mono: "'JetBrains Mono', monospace" };
type Tone = keyof Css;

export const rr = (g: G, x: number, y: number, w: number, h: number, r: number, fill: string) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
};
export const say = (g: G, s: string, x: number, y: number, px: number, fill: string, o: { mono?: boolean; w?: number; mid?: boolean; max?: number } = {}) => {
  g.font = `${o.w ?? 600} ${px}px ${o.mono ? FONT.mono : FONT.sans}`;
  g.fillStyle = fill;
  g.textAlign = o.mid ? "center" : "left";
  g.textBaseline = "middle";
  g.fillText(s, x, y, o.max);
};
export const tick = (g: G, x: number, y: number, r: number, stroke: string, w = r * 0.42) => {
  g.beginPath();
  g.moveTo(x - r * 0.8, y + r * 0.05);
  g.lineTo(x - r * 0.2, y + r * 0.62);
  g.lineTo(x + r * 0.85, y - r * 0.58);
  g.lineWidth = w;
  g.lineCap = g.lineJoin = "round";
  g.strokeStyle = stroke;
  g.stroke();
};

/** one short word, as large as its plate allows */
export const word = (s: string, tone: Tone = "ink", w = 256, h = 80, px = 46): Pic => [w, h, (g, W, H, c) => say(g, s, W / 2, H / 2 + 2, px, c[tone], { mid: true, w: 700, max: W - 16 })];
export const mono = (s: string, tone: Tone = "ink", w = 256, h = 64, px = 32): Pic => [w, h, (g, W, H, c) => say(g, s, W / 2, H / 2 + 1, px, c[tone], { mid: true, mono: true, max: W - 12 })];
/** grey lines that stand for text */
export const lines = (ws: number[], tone: Tone = "ink", w = 200, h = 140): Pic => [w, h, (g, W, H, c) => {
  const gap = H / ws.length;
  g.globalAlpha = 0.5;
  ws.forEach((k, i) => rr(g, 0, gap * (i + 0.5) - gap * 0.17, W * k, gap * 0.34, gap * 0.17, c[tone]));
}];
export const check = (tone: Tone = "on", px = 96): Pic => [px, px, (g, W, H, c) => tick(g, W / 2, H / 2, W * 0.32, c[tone], W * 0.13)];
