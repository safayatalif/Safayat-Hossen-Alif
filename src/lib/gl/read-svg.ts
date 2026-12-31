import type { Look, Shape } from "./relief";

const NONE: Look = { m: [1, 0, 0, 1, 0, 0], fill: null, stroke: null, width: 0, dash: [], off: 0, opacity: 0 };

/** a computed CSS colour as the shader wants it; whites are taken down a little, so light still shows on them */
export function rgb(s: string): [number, number, number, number] | null {
  if (!s || s === "none" || s === "transparent") return null;
  const n = (s.match(/-?[\d.]+(?:e-?\d+)?%?/g) ?? []).map((q) => (q.endsWith("%") ? parseFloat(q) / 100 : parseFloat(q)));
  const c = s.startsWith("color(") ? n.slice(0, 3) : n.slice(0, 3).map((v) => v / 255);
  if (c.length < 3) return null;
  const lin = c.map((v) => Math.max(0, Math.min(1, v)) ** 2.2), white = Math.min(...lin);
  return [...lin.map((v) => v * (1 - 0.14 * white * white)), n[3] ?? 1] as [number, number, number, number];
}
const px = (s: string) => parseFloat(s) || 0;

/** where a shape lies by the drawing's own attributes, before CSS moves anything */
function rest(el: SVGGraphicsElement, svg: SVGSVGElement): Look["m"] {
  let m: number[] = [1, 0, 0, 1, 0, 0];
  const before = (q: number[]) => { m = [q[0] * m[0] + q[2] * m[1], q[1] * m[0] + q[3] * m[1], q[0] * m[2] + q[2] * m[3], q[1] * m[2] + q[3] * m[3], q[0] * m[4] + q[2] * m[5] + q[4], q[1] * m[4] + q[3] * m[5] + q[5]]; };
  for (let p: Element | null = el; p && p !== svg; p = p.parentElement) {
    const t = (p as SVGGraphicsElement).transform?.baseVal?.consolidate?.()?.matrix;
    if (t) before([t.a, t.b, t.c, t.d, t.e, t.f]);
    if (p !== el && p.tagName.toLowerCase() === "svg") {
      const q = p as SVGSVGElement, vb = q.viewBox.baseVal, w = parseFloat(q.getAttribute("width") ?? "0");
      if (vb?.width && w) before([w / vb.width, 0, 0, w / vb.width, parseFloat(q.getAttribute("x") ?? "0"), parseFloat(q.getAttribute("y") ?? "0")]);
    }
  }
  return m as unknown as Look["m"];
}

/** The shapes of an SVG on the page, each with a way to ask how it looks right now, animations included. */
export function readSvg(svg: SVGSVGElement): Shape[] {
  const all = [...svg.querySelectorAll<SVGGeometryElement>("path,rect,circle,ellipse")].filter((e) => !e.closest("defs,clipPath,mask"));
  return all.flatMap((el): Shape[] => {
    const num = (a: string) => { const v = el.getAttribute(a); return v === null ? 0 : parseFloat(v); };
    const kind = el.tagName.toLowerCase() as Shape["kind"];
    const n = kind === "rect" ? [num("x"), num("y"), num("width"), num("height"), num("rx")] : kind === "circle" ? [num("cx"), num("cy"), num("r")] : kind === "ellipse" ? [num("cx"), num("cy"), num("rx"), num("ry")] : [];
    const style = getComputedStyle(el), still = el.getAttribute("vector-effect") ?? "";
    const up: CSSStyleDeclaration[] = [];
    for (let p = el.parentElement; p && p !== (svg as Element); p = p.parentElement) up.push(getComputedStyle(p));
    const unit = num("pathLength") > 0 && el.getTotalLength ? el.getTotalLength() / num("pathLength") : 1;
    const home = rest(el, svg), size = Math.sqrt(Math.abs(home[0] * home[3] - home[1] * home[2])) || 1;
    const look = (): Look => {
      if (style.display === "none" || up.some((s) => s.display === "none")) return NONE;
      const a = svg.getScreenCTM(), b = el.getScreenCTM();
      if (!a || !b) return NONE;
      const m = a.inverse().multiply(b);
      const fixed = still === "non-scaling-stroke" || style.getPropertyValue("vector-effect") === "non-scaling-stroke";
      const s = fixed ? 1 / (size * Math.sqrt(Math.abs(a.a * a.d - a.b * a.c)) || 1) : 1;
      const dash = style.strokeDasharray === "none" ? [] : style.strokeDasharray.split(/[ ,]+/).map((v) => px(v) * (fixed ? s : unit));
      return {
        m: [m.a, m.b, m.c, m.d, m.e, m.f], fill: rgb(style.fill), stroke: rgb(style.stroke), width: px(style.strokeWidth) * s,
        dash: dash.some((v) => v > 0) ? dash : [], off: px(style.strokeDashoffset) * (fixed ? s : unit),
        opacity: up.reduce((o, q) => o * px(q.opacity), px(style.opacity)),
      };
    };
    return [{ kind, n, d: el.getAttribute("d") ?? undefined, ball: kind === "circle" && (el.classList.contains("leaf") || !!el.closest(".sp-tree")), home, look }];
  });
}
