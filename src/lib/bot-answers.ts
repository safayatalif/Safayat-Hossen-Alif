import { EDUCATION, EXPERIENCE, SITE } from "@/data/site";

/** Prepared answers for when the AI is off, busy or not allowed: matched by keywords, in English or Bangla. */
/** the year the first job started, from its "Aug 2023 – …" period */
const since = EXPERIENCE.at(-1)!.period.match(/\d{4}/)![0];
const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
const [now, before] = [EXPERIENCE[0].company, EXPERIENCE[1].company];

/** general: used only when no topic matches, since many questions about a topic also say his name */
type Answer = { keys: string[]; en: string; bn: string; general?: true };

const ANSWERS: Answer[] = [
  {
    // first, so that "are you an AI?" is about the robot and not about Safayat's AI work
    keys: ["are you", "robot", "real person", "human", "your name", "gemini", "chatgpt", "privacy", "private", "my data", "my message", "what i type", "i type", "your answers", "তুমি কে", "আপনি কে", "রোবট", "মানুষ", "গোপন", "আমার লেখা", "আমার তথ্য"],
    en: "I'm a robot, and I can be wrong. My answers come from Google's Gemini or, when that's off, from ones prepared for this site. Google may read and use what you type, so leave out private details.",
    bn: "আমি একটা রোবট, আমার ভুল হতে পারে। উত্তর আসে Google-এর Gemini থেকে, আর সেটা বন্ধ থাকলে এই সাইটের তৈরি উত্তর থেকে। আপনি যা লেখেন তা Google পড়তে ও ব্যবহার করতে পারে, তাই ব্যক্তিগত কিছু লিখবেন না।",
  },
  {
    keys: ["hire", "contact", "email", "e-mail", "phone", "call", "reach", "price", "pricing", "cost", "rate", "quote", "budget", "book", "meeting", "available", "availability", "freelance", "jogajog", "যোগাযোগ", "ইমেইল", "ফোন", "দাম", "খরচ", "কাজ দিতে", "কাজ করাতে"],
    en: `Safayat is available for new work. Write to ${SITE.email}, or send a letter from the [contact page](/contact) and I'll fly it over.`,
    bn: `সাফায়াত নতুন কাজ নিচ্ছেন। ${SITE.email} ঠিকানায় লিখতে পারেন, অথবা [Contact পেজ](/contact) থেকে চিঠি পাঠান।`,
  },
  {
    keys: ["seo", "search engine", "google rank", "rank on google", "এসইও"],
    en: "Safayat does technical SEO, on-page SEO and content structure, local SEO, and getting sites found in AI answers. The details are on the [Services page](/services).",
    bn: "সাফায়াত টেকনিক্যাল SEO, অন-পেজ SEO ও কনটেন্ট সাজানো, লোকাল SEO, আর এআই উত্তরে সাইট আনার কাজ করেন। বিস্তারিত [Services পেজে](/services)।",
  },
  {
    keys: ["project", "portfolio", "best work", "example", "built", "made", "app", "website", "saas", "প্রজেক্ট", "প্রোজেক্ট", "বানিয়েছে", "ওয়েবসাইট"],
    en: "[VectorWiz](/projects/vectorwiz) turns artwork into vector files, and [Giga Rental System](/projects/giga-rental-system) runs rental businesses. The full wall is on the [Projects page](/projects).",
    bn: "[VectorWiz](/projects/vectorwiz) ছবি থেকে ভেক্টর ফাইল বানিয়ে দেয়। ভাড়ার ব্যবসার জন্য আছে [Giga Rental System](/projects/giga-rental-system), আর সব কাজ [Projects পেজে](/projects)।",
  },
  {
    keys: ["agent", "automation", "chatbot", "llm", "openai", "claude", " ai ", "এআই", "এজেন্ট", "অটোমেশন"],
    en: "Safayat builds AI agents that call tools, check their work and finish real tasks, plus chat, voice and workflow automation. The details are on the [Services page](/services).",
    bn: "সাফায়াত এমন এআই এজেন্ট বানান যারা টুল ব্যবহার করে, নিজের কাজ যাচাই করে আর কাজ শেষ করে। সাথে চ্যাট, ভয়েস আর কাজের অটোমেশনও আছে। বিস্তারিত [Services পেজে](/services)।",
  },
  {
    keys: ["service", "offer", "can he build", "build for me", "help me", "can you build", "do for me", "সার্ভিস", "সেবা", "কী করতে পারে", "কি করতে পারে"],
    en: "AI agents and automation, full-stack web apps, multi-tenant SaaS, custom ERP, UI/UX design, technical SEO and moving WordPress sites to custom code. Everything is on the [Services page](/services).",
    bn: "এআই এজেন্ট ও অটোমেশন, ফুল-স্ট্যাক ওয়েব অ্যাপ, SaaS, কাস্টম ERP, UI/UX ডিজাইন, টেকনিক্যাল SEO, আর WordPress থেকে কাস্টম কোডে যাওয়া। সব আছে [Services পেজে](/services)।",
  },
  {
    keys: ["hospital", "erp", "health", "h360", "হাসপাতাল"],
    en: "Safayat worked on all the modules of [H360](/projects/h360-hospital-erp), a hospital ERP, from registration and lab to pharmacy, accounts and HR. That covered requirements, development, rollout at multiple hospitals and staff training.",
    bn: "সাফায়াত [H360](/projects/h360-hospital-erp) নামের হাসপাতাল ERP-র সব মডিউল নিয়ে কাজ করেছেন, রেজিস্ট্রেশন আর ল্যাব থেকে ফার্মেসি, হিসাব আর HR পর্যন্ত। চাহিদা বোঝা, ডেভেলপমেন্ট, একাধিক হাসপাতালে চালু করা আর স্টাফদের ট্রেনিং, সবই এর মধ্যে ছিল।",
  },
  {
    keys: ["experience", "career", "job", "company", "work at", "years", "gigabit", "nextgen", "অভিজ্ঞতা", "চাকরি", "কোম্পানি", "কত বছর"],
    en: `Shipping software since ${since}. Safayat works at ${now} today, after building hospital systems at ${before} The whole line is on the [Experience page](/experience).`,
    bn: `সাফায়াত ${bnDigits(since)} সাল থেকে সফটওয়্যার বানাচ্ছেন। এখন কাজ করেন ${now}-এ, তার আগে ${before} কোম্পানিতে হাসপাতালের সিস্টেম বানিয়েছেন। পুরোটা [Experience পেজে](/experience)।`,
  },
  {
    keys: ["tech", "stack", "skill", "language", "framework", "tool", "next.js", "nextjs", "react", "nest", "laravel", "python", "database", "স্কিল", "টেকনোলজি", "প্রযুক্তি"],
    en: "Mostly TypeScript with Next.js, NestJS and PostgreSQL, plus Laravel, Docker and AI tools. Every tool has its own note on the [Tech page](/tech).",
    bn: "বেশির ভাগ কাজ TypeScript, Next.js, NestJS আর PostgreSQL দিয়ে। সাথে Laravel, Docker আর এআই টুল। পুরো তালিকা [Tech পেজে](/tech)।",
  },
  {
    keys: ["education", "study", "studies", "university", "degree", "college", "cgpa", "certificate", "পড়াশোনা", "বিশ্ববিদ্যালয়", "ডিগ্রি"],
    en: `${EDUCATION[0].title} at Southeast University, Dhaka, still ongoing, after a ${EDUCATION[1].title} at Shariatpur Polytechnic Institute. More on the [Experience page](/experience).`,
    bn: "সাফায়াত ঢাকার সাউথইস্ট বিশ্ববিদ্যালয়ে CSE-তে বি.এসসি. পড়ছেন। তার আগে শরীয়তপুর পলিটেকনিক থেকে CSE-তে ডিপ্লোমা করেছেন। আরও আছে [Experience পেজে](/experience)।",
  },
  {
    keys: ["where", "location", "based", "live", "country", "city", "remote", "timezone", "কোথায়", "ঠিকানা", "থাকে"],
    en: `Safayat is based in ${SITE.shortLocation}, and works with teams worldwide.`,
    bn: "সাফায়াত থাকেন ঢাকা, বাংলাদেশে, আর কাজ করেন সারা দুনিয়ার টিমের সাথে।",
  },
  {
    keys: ["blog", "article", "post", "writing", "ব্লগ", "লেখা"],
    en: "Safayat writes about coding agents, evals, MCP and Next.js. Pull up a chair at the [blog](/blog).",
    bn: "সাফায়াত কোডিং এজেন্ট, এআই পরীক্ষা, MCP আর Next.js নিয়ে লেখেন। পড়ুন [Blog পেজে](/blog)।",
  },
  {
    general: true,
    keys: ["who", "safayat", "alif", "about", "introduce", "সাফায়াত", "আলিফ", "কে "],
    en: `${SITE.name} is a Software Engineer from Dhaka who builds AI agents, multi-tenant SaaS and hospital ERP. There's more on the [About page](/about).`,
    bn: "সাফায়াত হোসেন আলিফ ঢাকার একজন সফটওয়্যার ইঞ্জিনিয়ার। এআই এজেন্ট, SaaS আর হাসপাতালের ERP বানান। আরও আছে [About পেজে](/about)।",
  },
  {
    general: true,
    keys: ["hello", "hi ", "hey", "salam", "হাই", "হ্যালো", "সালাম"],
    en: "Hi there! Ask me about Safayat's projects, skills or how to start working together.",
    bn: "হাই! সাফায়াতের প্রজেক্ট, স্কিল বা একসাথে কাজ শুরু করা নিয়ে জিজ্ঞাসা করুন।",
  },
];

export const isBangla = (s: string) => /[\u0980-\u09FF]/.test(s);

export function preparedAnswer(question: string) {
  const q = ` ${question.normalize("NFC").toLowerCase().replace(/[?!.,।]/g, " ")} `;
  const bn = isBangla(question);
  let best: Answer | undefined;
  let top = 0;
  for (const a of ANSWERS) {
    // Latin words must start at a word boundary ("app" but not "happy"); Bangla words take endings, so any place counts
    const score = a.keys.filter((k) => q.includes(isBangla(k) || k.startsWith(" ") ? k.normalize("NFC") : ` ${k}`)).length * (a.general ? 0.1 : 1);
    if (score > top) [best, top] = [a, score];
  }
  if (best) return bn ? best.bn : best.en;
  return bn
    ? "এটা আমার জানা নেই। সাফায়াতকে সরাসরি জিজ্ঞাসা করতে পারেন [Contact পেজ](/contact) থেকে।"
    : "I don't know that one. Ask Safayat directly from the [contact page](/contact) and you'll get a real answer.";
}
