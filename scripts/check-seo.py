"""Checks search titles (60 characters at most), descriptions (120 to 160) and that none repeats.

    python3 scripts/check-seo.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAME = " · Safayat Hossen Alif"
meta = (ROOT / "src/data/meta.ts").read_text()
posts = (ROOT / "src/data/posts.ts").read_text()
projects = (ROOT / "src/data/projects.ts").read_text()

rows = re.findall(r'"?([\w-]+)"?: \{\s*title: "([^"]+)",\s*description: "([^"]+)"', meta)
found = {r[0] for r in rows}
rows += re.findall(r'slug: "([\w-]+)",[\s\S]*?metaTitle: "([^"]+)",\s*metaDescription: "([^"]+)"', posts)

bad = [f"no meta for project {s}" for s in re.findall(r'\n    slug: "([\w-]+)"', projects) if s not in found]
for key, title, desc in rows:
    full = title + NAME if len(title + NAME) <= 60 else title
    if len(full) > 60:
        bad.append(f"{key}: title has {len(full)} characters")
    if not 120 <= len(desc) <= 160:
        bad.append(f"{key}: description has {len(desc)} characters")
for i, what in ((1, "title"), (2, "description")):
    texts = [r[i] for r in rows]
    bad += [f"{what} used twice: {t}" for t in {t for t in texts if texts.count(t) > 1}]

print(f"{len(rows)} pages checked")
print("\n".join(bad) or "all titles and descriptions are within the limits and unique")
sys.exit(bool(bad))
