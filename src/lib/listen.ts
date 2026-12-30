/** Turns the text of an article into pieces a voice can read, each short enough for every browser. */
export type Piece = { start: number; end: number };

/** Chrome's online voices stop without a word after about 15 seconds. */
const LONGEST = 200;

const sentences = (text: string): Piece[] => {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return [...new Intl.Segmenter("en", { granularity: "sentence" }).segment(text)].map((s) => ({ start: s.index, end: s.index + s.segment.length }));
  }
  return [...text.matchAll(/[\s\S]+?(?:[.!?]["')\]]*(?=\s+["'(]?[A-Z0-9])|$)/g)].map((m) => ({ start: m.index, end: m.index + m[0].length }));
};

/** Sentences of a text as places in it, without the spaces around them. A very long one is cut at a comma, or else between two words. */
export function piecesOf(text: string): Piece[] {
  const out: Piece[] = [];
  const add = (start: number, end: number) => {
    while (start < end && /\s/.test(text[start])) start++;
    while (end > start && /\s/.test(text[end - 1])) end--;
    if (end - start > LONGEST) {
      const part = text.slice(start, start + LONGEST);
      const comma = Math.max(part.lastIndexOf(", "), part.lastIndexOf("; "), part.lastIndexOf(": "));
      const cut = comma > 60 ? comma + 1 : part.lastIndexOf(" ");
      if (cut > 0) {
        add(start, start + cut);
        add(start + cut, end);
        return;
      }
    }
    if (/[\p{L}\p{N}]/u.test(text.slice(start, end))) out.push({ start, end });
  };
  for (const s of sentences(text)) add(s.start, s.end);
  return out;
}

/** The same words, with the signs a voice stumbles over written out. */
export const sayable = (s: string) =>
  s
    .replace(/\s+/g, " ")
    .replace(/(\w)@(\w)/g, "$1 at $2")
    .replace(/(\w)\^(\w)/g, "$1 to the power of $2")
    .replace(/\s*(?:→|=>|->)\s*/g, " to ")
    .replace(/(\w)_(?=\w)/g, "$1 ")
    .trim();

const LANG: Record<string, string> = { ts: "TypeScript", tsx: "TypeScript", js: "JavaScript", php: "PHP", sql: "SQL", json: "JSON", bash: "terminal commands", powershell: "PowerShell" };

/** What is said in place of something that only makes sense to the eye. */
export const noteFor = {
  code: (lang: string) => (LANG[lang] === "terminal commands" ? "The terminal commands are on the page." : LANG[lang] ? `There is a code sample in ${LANG[lang]} on the page.` : "There is an example on the page."),
  table: (heads: string[]) => {
    const h = heads.map((x) => x.trim()).filter(Boolean);
    return h.length > 1 ? `There is a table on the page, with the columns ${h.slice(0, -1).join(", ")} and ${h.at(-1)}.` : "There is a table on the page.";
  },
  drawing: (title: string) => `There is a drawing on the page: ${title.replace(/\.$/, "")}.`,
};

/** Spoken words in a minute at normal speed. */
const PACE = 155;
export const minutes = (words: number, rate = 1) => Math.max(1, Math.round(words / (PACE * rate)));
export const wordCount = (s: string) => s.split(/\s+/).filter(Boolean).length;
