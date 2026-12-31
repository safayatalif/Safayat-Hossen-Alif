"""Makes the 1200x630 share images in public/og for every page, project and post.

Run it after adding a project or a post, or changing a title:
    pip install pillow
    python3 scripts/make-og.py
"""
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/og"
W, H = 1200, 630
PAPER, TINT, INK, INK2, AC = "#F4F5F0", "#D9E8DA", "#15231C", "#46534B", "#15704A"


def font(name, size):
    return ImageFont.truetype(str(ROOT / "scripts/fonts" / name), size)


def title_font(size):
    return font("unbounded-latin-700-normal.woff", size)


def wrap(d, text, f, width):
    lines, cur = [], ""
    for word in text.split():
        nxt = f"{cur} {word}".strip()
        if d.textlength(nxt, font=f) <= width or not cur:
            cur = nxt
        else:
            lines.append(cur)
            cur = word
    return lines + [cur]


def base(eyebrow, title, sub, width, bg=TINT):
    im = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(im)
    for x in range(0, W, 60):
        d.line([(x, 0), (x, H)], fill="#CFE0D1" if bg == TINT else "#E9ECE5")
    for y in range(0, H, 60):
        d.line([(0, y), (W, y)], fill="#CFE0D1" if bg == TINT else "#E9ECE5")
    mono, body = font("jetbrains-mono-latin-600-normal.woff", 22), font("space-grotesk-latin-500-normal.woff", 29)
    size = 62
    while True:
        f = title_font(size)
        lines = wrap(d, title, f, width)
        if (len(lines) <= 4 and len(lines) * size * 1.14 <= 285 and max(d.textlength(l, font=f) for l in lines) <= width) or size <= 30:
            break
        size -= 2
    d.line([(70, 98), (108, 98)], fill=AC, width=4)
    d.text((124, 84), eyebrow.upper(), font=mono, fill=AC)
    y = 150
    for l in lines:
        d.text((68, y), l, font=f, fill=INK)
        y += int(size * 1.14)
    y += 20
    for l in wrap(d, sub, body, width)[:3]:
        d.text((70, y), l, font=body, fill=INK2)
        y += 40
    d.text((70, 548), "Safayat Hossen Alif", font=title_font(22), fill=INK)
    d.text((70, 580), "Software Engineer", font=font("jetbrains-mono-latin-600-normal.woff", 17), fill=INK2)
    return im


def save(im, key):
    im.save(OUT / f"{key}.jpg", quality=84, optimize=True, progressive=True)


def with_photo(im, src, height, right):
    p = Image.open(ROOT / "public" / src).convert("RGBA")
    p = p.resize((int(p.width * height / p.height), height), Image.LANCZOS)
    im.paste(p, (W - p.width - right, H - min(height, 560)), p)
    return im


def with_shot(im, src):
    s = Image.open(ROOT / "public" / src.lstrip("/")).convert("RGB")
    w = 620
    s = s.resize((w, int(s.height * w / s.width)), Image.LANCZOS).crop((0, 0, w, min(400, int(s.height * w / s.width))))
    mask = Image.new("L", s.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, s.width + 40, s.height - 1], 18, fill=255)
    im.paste(s, (W - w + 40, (H - s.height) // 2), mask)
    return im


def field(block, name):
    m = re.search(rf'\n    {name}:\s*"((?:[^"\\]|\\.)*)"', block)
    return m.group(1) if m else ""


def blocks(path):
    return ["\n    slug: " + b for b in re.split(r"\n    slug: ", (ROOT / path).read_text())[1:]]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.jpg"):
        old.unlink()
    pages = {
        "home": ("Portfolio", "Safayat Hossen Alif", "I build AI agents, SaaS products and custom software."),
        "about": ("About", "Who I am and how I work", "Software Engineer in Dhaka."),
        "experience": ("Experience", "Roles and what I shipped", "Hospital ERP first, now the Gigaverse companies."),
        "services": ("Services", "What I can build for you", "AI agents, SaaS, custom software and SEO."),
        "projects": ("Projects", "Selected work", "Live products, hospital systems and open source."),
        "tech": ("Tech stack", "Tools I build with", "Languages, frameworks, databases and AI tools."),
        "blog": ("Blog", "Articles on building software", "Architecture, AI engineering, databases and careers."),
        "contact": ("Contact", "Tell me about your project", "What to build, who will use it and when you need it."),
        "privacy": ("Privacy", "What this site does with your data", "The robot chat, the contact form and your browser."),
    }
    for key, (eyebrow, title, sub) in pages.items():
        im = base(eyebrow, title, sub, 640)
        save(with_photo(im, "safayat-hossen-alif-portrait.webp", 540, 10), key)
    for b in blocks("src/data/projects.ts"):
        cover = re.search(r'cover: \{[^}]*src: "([^"]+)"', b)
        im = base(field(b, "category"), field(b, "title"), field(b, "cat"), 500 if cover else 1000, PAPER)
        save(with_shot(im, cover.group(1)) if cover else im, "project-" + field(b, "slug"))
    for b in blocks("src/data/posts.ts"):
        save(base(field(b, "category"), field(b, "title"), "", 1000), "post-" + field(b, "slug"))
    print(len(list(OUT.glob("*.jpg"))), "images")


if __name__ == "__main__":
    main()
