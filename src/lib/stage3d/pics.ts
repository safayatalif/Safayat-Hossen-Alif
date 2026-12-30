
/* Drawings for labels and screens. They are printed on the 3D objects. */
type G = CanvasRenderingContext2D;
/** the page's own fonts; the browser fills in their real names */
export const FONT = { sans: "'Space Grotesk', sans-serif", mono: "'JetBrains Mono', monospace" };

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
  // dark words on a light surface look thinner under the lamp, so they get a little more ink
  if (parseInt(fill.slice(1, 3), 16) < 90) {
    g.lineWidth = px * 0.045;
    g.lineJoin = "round";
    g.strokeStyle = fill;
    g.strokeText(s, x, y, o.max);
  }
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
