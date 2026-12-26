/** The robot's answers are plain text with links written as [name](/path). This is all that reads and shows them. */
const LINK = /\[([^\]\n]+)\]\((\/[a-z0-9/-]*)\)/g;
const isBangla = (s: string) => /[\u0980-\u09FF]/.test(s);

/** Text and links, in order. */
export function pieces(text: string): (string | { name: string; href: string })[] {
  const out: (string | { name: string; href: string })[] = [];
  let at = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(at, m.index), { name: m[1], href: m[2] });
    at = m.index + m[0].length;
  }
  return [...out, text.slice(at)].filter(Boolean);
}

/** For the voice and screen readers: names only. */
export const spoken = (text: string) => text.replace(LINK, "$1");

/** The text word by word, for the typing effect. A link counts as one word, so it never shows half written. */
export const wordsOf = (text: string) => text.match(/(?:\[[^\]\n]+\]\([^)\s]+\)|\S)+\s*|\s+/g) ?? [];

// everyday Bangla words as people type them in Latin letters; none of them is an English word
const BANGLISH =
  /\b(ki|kivabe|kibhabe|keno|kothay|kothai|koto|koyta|kokhon|kake|kar|kon|kore|koren|korche|korchen|korse|korsen|korsi|koita|korte|korbo|korbe|korben|koreche|korechen|kaj|ache|achen|achhe|ami|amar|amake|apni|apnar|tumi|tomar|bhai|vai|theke|jonno|sathe|niye|diye|dite|banai|banan|banate|baniye|baniyeche|banano|parbe|parben|paren|pari|parbo|lagbe|chai|bolo|bolen|dekhao|kothar|jante|hobe|nai|valo|bhalo|kemon|ekta|ei)\b/i;
const ENGLISH =
  /\b(the|a|an|is|are|was|do|does|did|can|could|would|should|will|what|which|who|how|why|when|where|and|or|of|for|with|in|on|to|me|my|you|your|i|about|tell|show|have|has|hi|hello|hey|please|thanks)\b/i;

/** The language to answer in, from the latest question alone. Null: some other language, or too short to tell. */
export function languageOf(question: string): "bn" | "en" | null {
  if (isBangla(question) || BANGLISH.test(question)) return "bn";
  return ENGLISH.test(question) ? "en" : null;
}

/** Whether an answer came back in the wrong script. */
export const wrongScript = (answer: string, lang: "bn" | "en" | null) =>
  lang === "bn" ? !isBangla(answer) : isBangla(answer);
