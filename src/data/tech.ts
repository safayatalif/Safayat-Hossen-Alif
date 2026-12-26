export type TechGroup = "Languages" | "Frontend" | "Backend" | "Data" | "Realtime & Jobs" | "DevOps" | "Integrations" | "AI";

export type Tech = {
  slug: string;
  name: string;
  group: TechGroup;
  /** one-line description */
  short: string;
  /** year first used; left out where not known */
  since?: number;
};

export const TECH: Tech[] = [
  { slug: "typescript", name: "TypeScript", group: "Languages", since: 2023, short: "My default language, front to back, with shared types across apps." },
  { slug: "javascript", name: "JavaScript", group: "Languages", since: 2022, short: "The first language I used for the web." },
  { slug: "php", name: "PHP", group: "Languages", since: 2023, short: "Hospital ERP modules, written with Laravel." },
  { slug: "sql", name: "SQL", group: "Languages", since: 2022, short: "Hand-tuned queries, row locks and security policies." },
  { slug: "react", name: "React", group: "Frontend", since: 2023, short: "Dashboards, portals and fast, data-heavy UIs." },
  { slug: "nextjs", name: "Next.js", group: "Frontend", since: 2023, short: "My usual choice for SaaS and websites, now on Next.js 16." },
  { slug: "tailwind", name: "Tailwind CSS", group: "Frontend", since: 2023, short: "Design systems that stay consistent as products grow." },
  { slug: "redux", name: "Redux Toolkit", group: "Frontend", since: 2023, short: "Predictable state for real-time and complex screens." },
  { slug: "threejs", name: "Three.js", group: "Frontend", since: 2025, short: "Light 3D scenes and motion for the web." },
  { slug: "nestjs", name: "NestJS", group: "Backend", since: 2024, short: "Structured, modular APIs for bigger teams." },
  { slug: "nodejs", name: "Node.js", group: "Backend", since: 2022, short: "APIs, workers and scripts behind most of my products." },
  { slug: "express", name: "Express.js", group: "Backend", since: 2022, short: "Lean REST APIs with auth and role guards." },
  { slug: "laravel", name: "Laravel", group: "Backend", since: 2023, short: "Clinical and billing modules for hospital ERP." },
  { slug: "rest-api", name: "REST APIs", group: "Backend", since: 2022, short: "Clear, versioned APIs that other teams can trust." },
  { slug: "postgresql", name: "PostgreSQL", group: "Data", since: 2024, short: "My main database, from ledgers to job queues." },
  { slug: "oracle", name: "Oracle", group: "Data", since: 2023, short: "Large clinical and billing datasets in hospitals." },
  { slug: "mysql", name: "MySQL", group: "Data", since: 2022, short: "Classic relational work on earlier projects." },
  { slug: "mongodb", name: "MongoDB", group: "Data", since: 2022, short: "Document data for fast-moving early products." },
  { slug: "supabase", name: "Supabase", group: "Data", since: 2025, short: "Postgres, auth and storage for quick launches." },
  { slug: "prisma", name: "Prisma", group: "Data", since: 2024, short: "Typed data access and safe migrations." },
  { slug: "drizzle", name: "Drizzle ORM", group: "Data", since: 2025, short: "SQL-first, typed schema shared across apps." },
  { slug: "elasticsearch", name: "Elasticsearch", group: "Data", since: 2025, short: "Fast search across large catalogs." },
  { slug: "redis", name: "Redis", group: "Realtime & Jobs", since: 2024, short: "Caching, rate limits and pub/sub." },
  { slug: "bullmq", name: "BullMQ", group: "Realtime & Jobs", since: 2025, short: "Reliable background jobs with retries." },
  { slug: "socketio", name: "Socket.IO", group: "Realtime & Jobs", since: 2024, short: "Live updates, chat and real-time bidding." },
  { slug: "docker", name: "Docker", group: "DevOps", since: 2024, short: "Same build from laptop to production." },
  { slug: "dokploy", name: "Dokploy", group: "DevOps", since: 2025, short: "Self-hosted deploys on our own servers." },
  { slug: "vercel", name: "Vercel", group: "DevOps", since: 2023, short: "Preview deploys for every pull request." },
  { slug: "turborepo", name: "Turborepo", group: "DevOps", since: 2025, short: "Monorepos with shared UI and config." },
  { slug: "github", name: "Git & GitHub", group: "DevOps", since: 2022, short: "Reviews, CI and clean release flow." },
  { slug: "stripe", name: "Stripe", group: "Integrations", since: 2024, short: "Subscriptions, credits, deposits and donations." },
  { slug: "authjs", name: "Auth.js", group: "Integrations", since: 2025, short: "Sign-in with OAuth, magic links and roles." },
  { slug: "resend", name: "Resend", group: "Integrations", since: 2025, short: "Transactional email with React templates." },
  { slug: "zod", name: "Zod", group: "Backend", since: 2024, short: "One schema to validate forms, APIs and env config." },
  { slug: "playwright", name: "Playwright", group: "DevOps", since: 2026, short: "End-to-end tests that click through real checkouts." },
  { slug: "sentry", name: "Sentry", group: "DevOps", since: 2026, short: "Catch production errors before users report them." },
  { slug: "paypal", name: "PayPal", group: "Integrations", since: 2026, short: "A second checkout option next to Stripe." },
  { slug: "ai-workflows", name: "AI agents", group: "AI", since: 2025, short: "LLM features in products and in how my team ships." },
  { slug: "claude-code", name: "Claude Code", group: "AI", short: "Anthropic's coding agent: plans, edits many files and runs the tests." },
  { slug: "cursor", name: "Cursor", group: "AI", short: "AI code editor with an agent mode for changes across a codebase." },
  { slug: "copilot", name: "GitHub Copilot", group: "AI", short: "Inline suggestions and chat right inside the editor." },
  { slug: "antigravity", name: "Google Antigravity", group: "AI", short: "Google's agent-first IDE where agents plan, code and check their work." },
  { slug: "windsurf", name: "Windsurf", group: "AI", short: "AI editor whose agent works through multi-step tasks." },
  { slug: "codex", name: "OpenAI Codex", group: "AI", short: "OpenAI's coding agent for tasks, reviews and pull requests." },
  { slug: "gemini-cli", name: "Gemini CLI", group: "AI", short: "Google's open-source AI agent for the terminal." },
];

export const TECH_GROUPS: TechGroup[] = ["Languages", "Frontend", "Backend", "Data", "Realtime & Jobs", "DevOps", "Integrations", "AI"];

/** the core stack on Home and About, from what people see down to what it runs on */
export const CORE_LAYERS = [
  { name: "What you see", slugs: ["nextjs", "react", "typescript", "tailwind"] },
  { name: "What does the work", slugs: ["nestjs", "nodejs", "laravel", "ai-workflows"] },
  { name: "What it stands on", slugs: ["postgresql", "prisma", "redis", "docker"] },
];

/** the same three layers for the tools of one project; a layer with nothing in it is left out */
const ON_TOP = ["typescript", "javascript"], BELOW = ["sql", "redis"];
export const layersOf = (slugs: string[]) => {
  const at = (s: string) => {
    const g = getTech(s)?.group;
    if (g === "Frontend" || ON_TOP.includes(s)) return 0;
    return g === "Data" || g === "DevOps" || BELOW.includes(s) ? 2 : 1;
  };
  return CORE_LAYERS.map((l, k) => ({ name: l.name, slugs: slugs.filter((s) => getTech(s) && at(s) === k) })).filter((l) => l.slugs.length);
};

export const getTech = (slug: string) => TECH.find((t) => t.slug === slug);
