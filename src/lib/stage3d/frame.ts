import { hex, type Css, type Kit, type Paint, type Rects, type Scene } from "./kit";
import { lamp, lens, unit, type V3 } from "./math";

/** Everything the graphics card needs for one picture, worked out from the scene and the moment. */
export const SKY = 12;
export const REACH = 3.6;
export const ATLAS = 1024;
const KEY: V3 = unit([-0.5, 0.92, 0.46]);

/** ceiling lights spread evenly over the half sphere above the scene */
const SKY_DIRS: V3[] = Array.from({ length: SKY }, (_, i) => {
  const y = 0.3 + (0.68 * (i + 0.5)) / SKY, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const MID: V3 = [0, 0.9, 0];
export const LAMPS = {
  keyDir: KEY,
  keyCam: lamp(KEY, MID, REACH),
  skyDir: SKY_DIRS.flat(),
  skyCam: SKY_DIRS.map((d) => lamp(d, MID, REACH + 0.2)),
};

export const paintOf = (css: Css): Paint => Object.fromEntries(Object.entries(css).map(([k, v]) => [k, hex(v)])) as Paint;

export function camera(s: Scene, aspect: number, dx = 0, dy = 0) {
  const yaw = (((s.yaw ?? 28) + dx) * Math.PI) / 180, pitch = (((s.pitch ?? 24) + dy) * Math.PI) / 180;
  const to = s.to ?? [0, 0.95, 0], d = (s.dist ?? 11.5) * Math.max(1, 1.25 / aspect);
  const eye: V3 = [to[0] + Math.sin(yaw) * Math.cos(pitch) * d, to[1] + Math.sin(pitch) * d, to[2] + Math.cos(yaw) * Math.cos(pitch) * d];
  return { eye, cam: lens(eye, to, 27, aspect) };
}

export function record(kit: Kit, s: Scene, rects: Rects, paint: Paint, t: number, enter = 1) {
  kit.begin(rects, enter);
  s.draw(kit, t % s.loop, paint);
}

/** Places the scene's words and screens on one sheet. */
export function sheet(s: Scene, g: CanvasRenderingContext2D, css: Css): Rects {
  const out: Rects = {};
  let x = 4, y = 4, row = 0;
  g.clearRect(0, 0, ATLAS, ATLAS);
  for (const [k, [w, h, draw]] of Object.entries(s.pics ?? {})) {
    if (x + w + 4 > ATLAS) { x = 4; y += row + 8; row = 0; }
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    draw(g, w, h, css);
    g.restore();
    out[k] = [x / ATLAS, y / ATLAS, w / ATLAS, h / ATLAS];
    x += w + 8;
    row = Math.max(row, h);
  }
  return out;
}
