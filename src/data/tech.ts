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
  { slug: "javascript", name: "JavaScript", group: "Languages", since: 2022, short: "Where I started. Still the base of everything in the browser." },
  { slug: "php", name: "PHP", group: "Languages", since: 2023, short: "Laravel modules for a five-hospital ERP." },
  { slug: "sql", name: "SQL", group: "Languages", since: 2022, short: "Hand-tuned queries, row locks and security policies." },
  { slug: "react", name: "React", group: "Frontend", since: 2023, short: "Dashboards, portals and fast, data-heavy UIs." },
  { slug: "nextjs", name: "Next.js", group: "Frontend", since: 2023, short: "My go-to for SaaS and sites, now on Next.js 16." },
  { slug: "tailwind", name: "Tailwind CSS", group: "Frontend", since: 2023, short: "Design systems that stay consistent as products grow." },
  { slug: "redux", name: "Redux Toolkit", group: "Frontend", since: 2023, short: "Predictable state for real-time and complex screens." },
  { slug: "threejs", name: "Three.js", group: "Frontend", since: 2025, short: "Light 3D and motion, like the scene on my home page." },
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
  { slug: "elasticsearch", name: "Elasticsearch", group: "Data", since: 2025, short: "Fast search across large catalogues." },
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

/** the core stack shown as icons on Home and About */
export const CORE_SLUGS = ["nextjs", "react", "typescript", "nodejs", "nestjs", "laravel", "postgresql", "prisma", "redis", "docker", "tailwind", "ai-workflows"];

export const getTech = (slug: string) => TECH.find((t) => t.slug === slug);

const ALIASES: Record<string, string> = {
  "react.js": "react", redux: "redux", "express.js": "express", git: "github", github: "github",
  "rest api": "rest-api", "openai apis": "ai-workflows", claude: "claude-code", cursor: "cursor", copilot: "copilot", "github copilot": "copilot", codex: "codex", antigravity: "antigravity",
  "agentic workflows": "ai-workflows", "ci/cd": "github", "tailwind css": "tailwind", "oracle database": "oracle",
};
/** Find a technology by its display name (used to link skill tags). */
export const findTech = (label: string) => {
  const k = label.toLowerCase();
  return TECH.find((t) => t.name.toLowerCase() === k) || (ALIASES[k] ? getTech(ALIASES[k]) : undefined);
};
