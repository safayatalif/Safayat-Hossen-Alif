"""Writes src/lib/gl/name-glyphs.ts: the letters of the name as outlines and cap triangles, for the 3D name in the footer.

Font: Unbounded (SIL Open Font License), weight 700, the font of the logotype.
Usage: python3 scripts/make-name-glyphs.py Unbounded[wght].ttf
Needs: fonttools, uharfbuzz, shapely, mapbox_earcut, numpy
"""
import io, sys
from pathlib import Path
import numpy as np
import mapbox_earcut as earcut
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from shapely.geometry import Polygon
from shapely.ops import unary_union

WORDS = ["Safayat", "Hossen", "Alif"]
f = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 700})
upm = f["head"].unitsPerEm
K = 1000 / upm
gs = f.getGlyphSet()


def flatten(name):
    pen = DecomposingRecordingPen(gs)
    gs[name].draw(pen)
    out, cur = [], []
    for op, a in pen.value:
        if op == "moveTo":
            cur = [a[0]]
        elif op == "lineTo":
            cur.append(a[0])
        elif op == "qCurveTo":
            pts = list(a)
            p0 = cur[-1]
            for i in range(len(pts) - 1):
                c = pts[i]
                e = pts[-1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                # enough steps for a smooth edge at the size the name is shown
                bend = np.hypot(p0[0] - 2 * c[0] + e[0], p0[1] - 2 * c[1] + e[1]) * K
                n = max(1, int(np.ceil(np.sqrt(bend / 3.5))))
                for k in range(1, n + 1):
                    t = k / n
                    cur.append(tuple((1 - t) ** 2 * p0[j] + 2 * t * (1 - t) * c[j] + t * t * e[j] for j in (0, 1)))
                p0 = e
        elif op in ("closePath", "endPath"):
            out.append(cur)
    return out


def area(c):
    return sum(c[i][0] * c[(i + 1) % len(c)][1] - c[(i + 1) % len(c)][0] * c[i][1] for i in range(len(c))) / 2


def glyph(name):
    cs = flatten(name)
    # TrueType: outer contours run clockwise, holes the other way
    solid = unary_union([Polygon(c).buffer(0) for c in cs if area(c) < 0])
    holes = [Polygon(c).buffer(0) for c in cs if area(c) > 0]
    shape = solid.difference(unary_union(holes)) if holes else solid
    shape = shape.simplify(0.7 / K)
    parts = []
    for p in getattr(shape, "geoms", [shape]):
        rings = [list(p.exterior.coords)[:-1]] + [list(r.coords)[:-1] for r in p.interiors]
        fixed = []
        for i, r in enumerate(rings):
            if (area(r) > 0) != (i == 0):
                r = r[::-1]
            fixed.append([(round(x * K), round(y * K)) for x, y in r])
        flat = np.array([q for r in fixed for q in r], dtype=np.float64)
        ends = np.cumsum([len(r) for r in fixed]).astype(np.uint32)
        tri = earcut.triangulate_float64(flat, ends).tolist()
        parts.append((fixed, tri))
    return parts


buf = io.BytesIO()
f.save(buf)
face = hb.Face(buf.getvalue())
font = hb.Font(face)
order = f.getGlyphOrder()
glyphs, lines = {}, []
for w in WORDS:
    b = hb.Buffer()
    b.add_str(w)
    b.guess_segment_properties()
    hb.shape(font, b, {"kern": True, "liga": False})
    x, row = 0, []
    for ch, info, pos in zip(w, b.glyph_infos, b.glyph_positions):
        name = order[info.codepoint]
        glyphs.setdefault(ch, glyph(name))
        row.append((ch, round((x + pos.x_offset) * K)))
        x += pos.x_advance
    lines.append((w, round(x * K), row))

js = ["// Made by scripts/make-name-glyphs.py from the font Unbounded (SIL Open Font License). Do not edit by hand.",
      "/** [rings as x,y,x,y…, cap triangles] for each separate part of a letter; 1000 units to the em, y up */",
      "export type GlyphPart = readonly [readonly (readonly number[])[], readonly number[]];",
      "export const GLYPHS: Record<string, readonly GlyphPart[]> = {"]
for ch, parts in glyphs.items():
    body = ",".join("[[" + ",".join("[" + ",".join(str(int(v)) for q in r for v in q) + "]" for r in rings) + "],[" + ",".join(map(str, tri)) + "]]" for rings, tri in parts)
    js.append(f"  {ch}: [{body}],")
js += ["};", "", "/** the words with the font's own spacing: width, and where each letter starts */",
       "export const WORDS: readonly { w: number; at: readonly (readonly [string, number])[] }[] = ["]
for w, adv, row in lines:
    js.append(f"  {{ w: {adv}, at: [" + ", ".join(f'["{c}", {x}]' for c, x in row) + "] },")
js += ["];", ""]
out = Path(__file__).resolve().parent.parent / "src/lib/gl/name-glyphs.ts"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text("\n".join(js))
print(out, out.stat().st_size, {c: [sum(len(r) for r in p[0]) for p in ps] for c, ps in glyphs.items()})
