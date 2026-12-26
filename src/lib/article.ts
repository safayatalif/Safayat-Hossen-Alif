/**
 * Small parser for the article files in src/content/blog.
 * Blocks: "## " and "### " headings, "- " and "1. " lists, "> " quotes, "| " tables,
 * "~~~lang" code fences, "::draw name" for a drawing from src/components/explain, everything else is a paragraph (the first one is the lead).
 * Inline: `code`, **bold**, [text](url).
 */
export type Block =
  | { t: "lead" | "p" | "quote"; text: string }
  | { t: "h2" | "h3"; text: string; id: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "code"; lang: string; code: string }
  | { t: "draw"; name: string }
  | { t: "table"; head: string[]; rows: string[][] };

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const cells = (line: string) =>
  line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export function parseArticle(src: string): Block[] {
  const lines = src.trim().split("\n");
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("~~~")) {
      const lang = line.slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("~~~")) code.push(lines[i++]);
      i++;
      out.push({ t: "code", lang, code: code.join("\n") });
      continue;
    }
    if (line.startsWith("### ") || line.startsWith("## ")) {
      const t = line.startsWith("### ") ? "h3" : "h2";
      const text = line.replace(/^#+ /, "");
      out.push({ t, text, id: slugify(text) });
      i++;
      continue;
    }
    if (line.startsWith("::draw ")) {
      out.push({ t: "draw", name: line.slice(7).trim() });
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(cells(lines[i++]));
      out.push({ t: "table", head: rows[0], rows: rows.slice(2) });
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) items.push(lines[i++].slice(2));
      out.push({ t: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ""));
      out.push({ t: "ol", items });
      continue;
    }
    if (line.startsWith("> ")) {
      out.push({ t: "quote", text: line.slice(2) });
      i++;
      continue;
    }
    const text: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||~~~|::draw |> |- |\d+\. )/.test(lines[i])) text.push(lines[i++].trim());
    out.push({ t: out.length ? "p" : "lead", text: text.join(" ") });
  }
  return out;
}

/** plain words of a text, without the link addresses and marks */
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`]/g, "");

export const countWords = (src: string) => plain(src.replace(/^::draw .*$/gm, "")).split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
