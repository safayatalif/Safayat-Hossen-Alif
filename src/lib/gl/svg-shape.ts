/** Reads the outlines of SVG drawings, so that they can be given thickness. No DOM in here. */

export type P2 = readonly [number, number];
/** one stroke of the pen; `closed` when it comes back to where it began */
export type Line = { pts: P2[]; closed: boolean };

const NEED: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

/** a part of an ellipse as points, the way SVG's A command describes it */
function arc(x0: number, y0: number, rx: number, ry: number, tilt: number, big: number, sweep: number, x: number, y: number, fine: number): P2[] {
  if (!rx || !ry) return [[x, y]];
  const f = (tilt * Math.PI) / 180, c = Math.cos(f), s = Math.sin(f);
  const dx = (x0 - x) / 2, dy = (y0 - y) / 2, u = c * dx + s * dy, v = -s * dx + c * dy;
  const over = Math.sqrt((u * u) / (rx * rx) + (v * v) / (ry * ry));
  if (over > 1) { rx *= over; ry *= over; }
  const den = rx * rx * v * v + ry * ry * u * u;
  const k = (big === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / (den || 1)));
  const cu = (k * rx * v) / ry, cv = (-k * ry * u) / rx;
  const a0 = Math.atan2((v - cv) / ry, (u - cu) / rx);
  let turn = Math.atan2((-v - cv) / ry, (-u - cu) / rx) - a0;
  if (sweep && turn < 0) turn += Math.PI * 2;
  if (!sweep && turn > 0) turn -= Math.PI * 2;
  const n = Math.max(3, Math.ceil((Math.abs(turn) * Math.sqrt(Math.max(rx, ry) / fine)) / 1.6));
  const mx = (x0 + x) / 2, my = (y0 + y) / 2;
  return Array.from({ length: n }, (_, i): P2 => {
    const a = a0 + (turn * (i + 1)) / n, p = rx * Math.cos(a) + cu, q = ry * Math.sin(a) + cv;
    return [c * p - s * q + mx, s * p + c * q + my];
  });
}

/** the d of a path as lines of points; `fine` is about how far they may lie from the true curve */
export function readPath(d: string, fine = 0.12): Line[] {
  // the two flags of an arc may be written without a space after them, so a path is read word by word
  const words: string[] = [], word = /\s*,?\s*([a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/y, flag = /\s*,?\s*([01])/y;
  for (let p = 0, arcs = false, k = 0; p < d.length;) {
    const r = arcs && (k % 7 === 3 || k % 7 === 4) ? flag : word;
    r.lastIndex = p;
    const q = r.exec(d);
    if (!q) break;
    p = r.lastIndex;
    if (/[a-zA-Z]/.test(q[1])) { arcs = /a/i.test(q[1]); k = 0; } else k++;
    words.push(q[1]);
  }
  const out: Line[] = [];
  let pts: P2[] = [], x = 0, y = 0, sx = 0, sy = 0, i = 0, cmd = "", bx = 0, by = 0, was = "";
  const end = (closed: boolean) => { if (pts.length) out.push({ pts, closed }); pts = []; };
  const curve = (n: number, f: (t: number) => P2) => { for (let k = 1; k <= n; k++) pts.push(f(k / n)); };
  const steps = (...q: number[]) => {
    let l = 0;
    for (let k = 2; k < q.length; k += 2) l += Math.hypot(q[k] - q[k - 2], q[k + 1] - q[k - 1]);
    return Math.max(3, Math.min(40, Math.ceil(Math.sqrt(l / fine) / 1.7)));
  };
  while (i < words.length) {
    if (/[a-zA-Z]/.test(words[i])) cmd = words[i++];
    const C = cmd.toUpperCase(), rel = cmd !== C, need = NEED[C];
    if (need === undefined) break;
    const a = words.slice(i, i + need).map(Number);
    i += need;
    if (a.length < need) break;
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === "Z") {
      end(true);
      x = sx; y = sy;
      if (i < words.length && !/[mM]/.test(words[i])) pts = [[x, y]];
    } else if (C === "M") {
      end(false);
      x = sx = ox + a[0]; y = sy = oy + a[1];
      pts = [[x, y]];
      cmd = rel ? "l" : "L";
    } else {
      if (!pts.length) pts = [[x, y]];
      const x0 = x, y0 = y;
      if (C === "L") { x = ox + a[0]; y = oy + a[1]; pts.push([x, y]); }
      else if (C === "H") { x = ox + a[0]; pts.push([x, y]); }
      else if (C === "V") { y = oy + a[0]; pts.push([x, y]); }
      else if (C === "A") {
        x = ox + a[5]; y = oy + a[6];
        pts.push(...arc(x0, y0, Math.abs(a[0]), Math.abs(a[1]), a[2], a[3], a[4], x, y, fine));
      } else if (C === "C" || C === "S") {
        const q = C === "C" ? a : [was === "C" || was === "S" ? 2 * x - bx - ox : x - ox, was === "C" || was === "S" ? 2 * y - by - oy : y - oy, ...a];
        const [x1, y1, x2, y2, x3, y3] = q.map((v, k) => v + (k % 2 ? oy : ox));
        curve(steps(x0, y0, x1, y1, x2, y2, x3, y3), (t) => { const u = 1 - t; return [u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3]; });
        bx = x2; by = y2; x = x3; y = y3;
      } else {
        const x1 = C === "Q" ? ox + a[0] : was === "Q" || was === "T" ? 2 * x - bx : x, y1 = C === "Q" ? oy + a[1] : was === "Q" || was === "T" ? 2 * y - by : y;
        const x2 = ox + a[need - 2], y2 = oy + a[need - 1];
        curve(steps(x0, y0, x1, y1, x2, y2), (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]; });
        bx = x1; by = y1; x = x2; y = y2;
      }
    }
    was = C;
  }
  end(false);
  return out;
}

export function roundRect(x: number, y: number, w: number, h: number, r: number): P2[] {
  r = Math.min(r, w / 2, h / 2);
  if (r < 0.05) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const n = Math.max(3, Math.min(10, Math.ceil(r)));
  const corner = (cx: number, cy: number, a: number) => Array.from({ length: n + 1 }, (_, k): P2 => [cx + r * Math.cos(a + (k / n) * (Math.PI / 2)), cy + r * Math.sin(a + (k / n) * (Math.PI / 2))]);
  return tidy([...corner(x + w - r, y + r, -Math.PI / 2), ...corner(x + w - r, y + h - r, 0), ...corner(x + r, y + h - r, Math.PI / 2), ...corner(x + r, y + r, Math.PI)], true);
}

export const oval = (cx: number, cy: number, rx: number, ry: number): P2[] => {
  const n = Math.max(14, Math.min(64, Math.ceil(Math.max(rx, ry) * 2.4)));
  return Array.from({ length: n }, (_, k): P2 => [cx + rx * Math.cos((k / n) * Math.PI * 2), cy + ry * Math.sin((k / n) * Math.PI * 2)]);
};

/** without points that lie on top of each other */
export function tidy(pts: readonly P2[], closed: boolean, near = 0.02): P2[] {
  const out = pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > near);
  while (closed && out.length > 2 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) <= near) out.pop();
  return out;
}

export const area = (p: readonly P2[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;

/** cuts a shape without holes, its rim running anticlockwise, into triangles */
export function triangles(p: readonly P2[]): number[] {
  const left = p.map((_, i) => i), out: number[] = [];
  const turn = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let stuck = 0;
  for (let i = 0; left.length > 3 && stuck < left.length;) {
    const n = left.length, ia = left[(i + n - 1) % n], ib = left[i % n], ic = left[(i + 1) % n];
    const a = p[ia], b = p[ib], c = p[ic];
    const ear = turn(a, b, c) > 1e-9 && !left.some((k) => {
      if (k === ia || k === ib || k === ic) return false;
      const q = p[k];
      return turn(a, b, q) >= -1e-9 && turn(b, c, q) >= -1e-9 && turn(c, a, q) >= -1e-9;
    });
    if (ear) { out.push(ia, ib, ic); left.splice(i % n, 1); stuck = 0; } else { stuck++; i++; }
    if (left.length) i %= left.length;
  }
  if (left.length === 3) out.push(left[0], left[1], left[2]);
  return out;
}

/** a line cut to the stretch between two distances from its start */
export function stretch(pts: readonly P2[], from: number, to: number): P2[] {
  const out: P2[] = [];
  let d = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
    const at = (q: number): P2 => { const k = (q - d) / l; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
    if (d + l > from && d < to) {
      if (!out.length) out.push(at(Math.max(from, d)));
      out.push(at(Math.min(to, d + l)));
    }
    d += l;
  }
  return out;
}
export const long = (pts: readonly P2[]) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
