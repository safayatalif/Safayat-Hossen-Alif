"""Makes the pictures at the top of the contact form's two emails: public/mail/letter.gif (to me) and landed.gif (to the visitor).

    pip install pillow
    python3 scripts/make-mail-gif.py

The first and last pictures are the same: the letter has arrived. Mail apps that show only one picture show that one.
"""
from math import atan2, degrees
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H, S = 1200, 420, 2  # twice the size it is shown at; drawn S times larger again for smooth edges
TINT, GRID, INK, AC, LITE, DARK, CARD = "#D9E8DA", "#CFE0D1", "#12241B", "#187449", "#46C58C", "#0F4A2F", "#FFFFFF"
FLY = 34
# the way in: up from the left edge, a loop's worth of curve, down into the envelope
PATH = [((-60, 400), (180, 420), (330, 330), (470, 300)), ((610, 270), (690, 350), (610, 375)), ((520, 395), (560, 60), (760, 60)), ((890, 60), (950, 110), (962, 190))]


def points():
    out, start = [], PATH[0][0]
    for i, seg in enumerate(PATH):
        a, b, c = seg[1:] if i == 0 else seg
        for k in range(60):
            t = k / 60
            u = 1 - t
            out.append(tuple(u**3 * start[j] + 3 * u * u * t * a[j] + 3 * u * t * t * b[j] + t**3 * c[j] for j in (0, 1)))
        start = c
    return out + [start]


PTS = points()


def background(words):
    im = Image.new("RGB", (W * S, H * S), TINT)
    d = ImageDraw.Draw(im)
    for x in range(0, W, 60):
        d.line([(x * S, 0), (x * S, H * S)], fill=GRID, width=S)
    for y in range(0, H, 60):
        d.line([(0, y * S), (W * S, y * S)], fill=GRID, width=S)
    f = ImageFont.truetype(str(ROOT / "scripts/fonts/unbounded-latin-700-normal.woff"), 62 * S)
    for i, line in enumerate(words):
        d.text((56 * S, (62 + i * 76) * S), line, font=f, fill=INK)
    return im


def poly(d, pts, **kw):
    d.polygon([(x * S, y * S) for x, y in pts], **kw)


def envelope(d, letter, tick):
    """letter: how far the paper sticks out (0 inside, 1 out). tick: size of the check mark."""
    x, y, w, h = 838, 214, 248, 160
    d.rounded_rectangle([x * S, y * S, (x + w) * S, (y + h) * S], 14 * S, fill=DARK)
    if letter > 0:
        top = y + 24 - 84 * letter
        d.rounded_rectangle([(x + 24) * S, top * S, (x + w - 24) * S, (y + h - 14) * S], 8 * S, fill=CARD)
        for i, r in enumerate((150, 118, 72)):
            d.line([((x + 44) * S, (top + 26 + i * 20) * S), ((x + 44 + r) * S, (top + 26 + i * 20) * S)], fill=AC if i == 2 else GRID, width=7 * S)
    # the front: two sides and the lower flap
    d.rounded_rectangle([x * S, (y + h - 40) * S, (x + w) * S, (y + h) * S], 14 * S, fill=AC)
    poly(d, [(x, y + 12), (x + w / 2, y + 96), (x + w, y + 12), (x + w, y + h - 16), (x, y + h - 16)], fill=AC)
    d.line([((x + 10) * S, (y + h - 10) * S), ((x + w / 2) * S, (y + 96) * S), ((x + w - 10) * S, (y + h - 10) * S)], fill="#2A8A5B", width=3 * S, joint="curve")
    if tick > 0:
        cx, cy, r = x + w - 4, y + 4, 34 * tick
        d.ellipse([(cx - r - 6) * S, (cy - r - 6) * S, (cx + r + 6) * S, (cy + r + 6) * S], fill=TINT)
        d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], fill=LITE)
        d.line([((cx + a * r) * S, (cy + b * r) * S) for a, b in ((-0.42, 0.02), (-0.1, 0.34), (0.45, -0.3))], fill=DARK, width=int(8 * tick * S), joint="curve")


def trail(d, upto):
    for i in range(0, upto, 6):
        a, b = PTS[i], PTS[min(i + 3, upto)]
        d.line([(a[0] * S, a[1] * S), (b[0] * S, b[1] * S)], fill="#7FB296", width=4 * S)


def plane(im, at, size):
    """The paper plane of the contact form, nose along the path."""
    i = min(at, len(PTS) - 2)
    (x0, y0), (x1, y1) = PTS[max(i - 2, 0)], PTS[i + 1]
    k = size * S / 64
    p = Image.new("RGBA", (int(80 * k),) * 2, (0, 0, 0, 0))
    d = ImageDraw.Draw(p)
    m = lambda pts: [((a + 8) * k, (b + 8) * k) for a, b in pts]
    out = [(4, 30), (60, 6), (44, 58), (32, 38), (4, 30)]
    d.polygon(m(out), fill=CARD)
    d.polygon(m([(60, 6), (32, 38), (44, 58)]), fill="#E7F0E6")
    d.line(m(out), fill=AC, width=int(2.6 * k), joint="curve")
    d.line(m([(60, 6), (32, 38), (28, 54), (39, 47)]), fill=AC, width=int(2.6 * k), joint="curve")
    p = p.rotate(-degrees(atan2(y1 - y0, x1 - x0)) - 40, resample=Image.BICUBIC, expand=True)
    x, y = PTS[i]
    im.paste(p, (int(x * S - p.width / 2), int(y * S - p.height / 2)), p)


def frame(bg, fly=None, letter=1.0, tick=1.0):
    im = bg.copy()
    d = ImageDraw.Draw(im)
    trail(d, len(PTS) - 1 if fly is None else fly)
    envelope(d, letter, tick)
    if fly is not None:
        plane(im, fly, 104)
    return im.resize((W, H), Image.LANCZOS)


def make(name, words):
    bg = background(words)
    end = frame(bg)
    frames, times = [end], [1600]
    for i in range(FLY):
        t = i / (FLY - 1)
        frames.append(frame(bg, int((t * t * (3 - 2 * t) * 0.6 + t * 0.4) * (len(PTS) - 1)), 0, 0))
        times.append(60)
    for letter, tick in ((0.35, 0), (0.75, 0), (1.08, 0), (1, 0.5), (1, 1.15)):
        frames.append(frame(bg, None, letter, tick))
        times.append(60)
    frames.append(end)
    times.append(4000)
    # one palette for all pictures, so nothing flickers
    sheet = Image.new("RGB", (W, H * 3))
    for i, f in enumerate((end, frames[12], frames[24])):
        sheet.paste(f, (0, H * i))
    pal = sheet.quantize(48, dither=Image.Dither.NONE)
    out = ROOT / f"public/mail/{name}.gif"
    out.parent.mkdir(exist_ok=True)
    first, *rest = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
    first.save(out, save_all=True, append_images=rest, duration=times, loop=1, optimize=True, disposal=1)
    print(name, out.stat().st_size // 1024, "KB", len(frames), "pictures")


if __name__ == "__main__":
    make("letter", ("New letter", "for you"))
    make("landed", ("Your letter", "landed"))
