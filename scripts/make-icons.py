"""Makes public/favicon.ico, the two PNG icons and public/apple-touch-icon.png, the same mark as public/favicon.svg.

Google's search results take a PNG or ICO, not an SVG, and look best with one larger than 48 pixels.
Keep the addresses as they are: Google asks for a favicon address that does not change.

    pip install pillow
    python3 scripts/make-icons.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path(__file__).resolve().parent.parent / "public"
FONT = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"  # same shapes as Arial Bold


def icon(size, radius):
    k = size * 8 / 64
    im = Image.new("RGBA", (size * 8, size * 8), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, size * 8 - 1, size * 8 - 1), radius * k, fill="#17251E")
    f = ImageFont.truetype(FONT, round(27 * k))
    s, a = d.textlength("S", font=f) - k, d.textlength("A", font=f)
    x = 32 * k - (s + a) / 2
    d.text((x, 42 * k), "S", font=f, fill="#F4F5F0", anchor="ls")
    d.text((x + s, 42 * k), "A", font=f, fill="#2FBF7A", anchor="ls")
    return im.resize((size, size), Image.LANCZOS)


icon(48, 16).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
for size in (96, 192):
    icon(size, 16).save(PUBLIC / f"icon-{size}.png", optimize=True)
icon(180, 0).convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)
