import type { IconName } from "@/components/icons";

export type TechGroup = "Languages" | "Frontend" | "Backend" | "Data" | "Realtime & Jobs" | "Platform & DevOps" | "Integrations" | "AI & Tooling";

export type Tech = {
  slug: string;
  name: string;
  group: TechGroup;
  icon: IconName;
  /** short code shown on the 3D badge */
  mono: string;
  since: number;
  level: "Daily driver" | "Production" | "Working knowledge";
  summary: string;
  how: string[];
  patterns?: string[];
  related: string[];
};

export const TECH: Tech[] = [
  // ---------- Languages
  {
    slug: "typescript", name: "TypeScript", group: "Languages", icon: "code", mono: "TS", since: 2023, level: "Daily driver",
    summary: "My default language for both frontend and backend work. Every recent product I've led — SaaS platforms, client portals, booking engines — is TypeScript end to end.",
    how: [
      "Shared types between Next.js frontends and NestJS / Express APIs in monorepos",
      "Strict mode, typed environment config and zod-validated boundaries",
      "Typed database layers with Prisma and Drizzle so schema changes surface as compile errors",
    ],
    patterns: ["Discriminated unions for workflow states (quote → order → delivered)", "Typed API clients generated from shared schemas"],
    related: ["nextjs", "nestjs", "nodejs", "prisma", "drizzle"],
  },
  {
    slug: "javascript", name: "JavaScript", group: "Languages", icon: "code", mono: "JS", since: 2022, level: "Daily driver",
    summary: "Where I started: dozens of vanilla JS projects on my GitHub, then React, Node and Express. Still the language of the browser underneath everything I ship.",
    how: ["DOM-level work and interactive UIs without frameworks when a page needs to stay light", "Node.js and Express backends (BikeBid, Medicare Point, call center API)", "jQuery-driven interfaces inside the H360 hospital ERP"],
    related: ["typescript", "react", "nodejs", "express"],
  },
  {
    slug: "php", name: "PHP", group: "Languages", icon: "code", mono: "PHP", since: 2023, level: "Production",
    summary: "The language of the H360 Hospital ERP. I built and maintained Laravel modules in PHP for clinical, billing and operational workflows.",
    how: ["Laravel controllers, services and REST endpoints for the ERP", "Report and billing logic against Oracle", "Production debugging on live hospital deployments"],
    related: ["laravel", "oracle", "mysql"],
  },
  {
    slug: "sql", name: "SQL", group: "Languages", icon: "database", mono: "SQL", since: 2022, level: "Daily driver",
    summary: "I write and tune raw SQL whenever an ORM gets in the way — from Oracle clinical reports to Postgres row locks that keep bookings and bids consistent.",
    how: ["Query optimization for heavy clinical and billing reports on Oracle", "SELECT … FOR UPDATE and advisory locks for concurrency-safe writes", "Row Level Security policies on Supabase Postgres"],
    patterns: ["Recount inside the transaction instead of caching counters", "Append-only ledgers where the balance is always a SUM"],
    related: ["postgresql", "oracle", "mysql"],
  },
  // ---------- Frontend
  {
    slug: "react", name: "React", group: "Frontend", icon: "monitor", mono: "Re", since: 2023, level: "Daily driver",
    summary: "The UI layer of almost everything I build — from Vite SPAs like the PSW Energy client portal to React Server Components in Next.js.",
    how: ["Data-dense dashboards with TanStack Query and optimistic updates", "Reusable UI packages shared across apps in a monorepo", "Route-level code splitting and lazy loading to keep bundles small"],
    related: ["nextjs", "typescript", "tailwind", "redux"],
  },
  {
    slug: "nextjs", name: "Next.js", group: "Frontend", icon: "layout", mono: "N", since: 2023, level: "Daily driver",
    summary: "My main framework for products and marketing sites. I've shipped Next.js 16 App Router platforms with admin CMSs, customer dashboards, staff workspaces and public sites in one codebase.",
    how: ["App Router with Server Components, route handlers and server actions", "Multi-surface apps: marketing + customer dashboard + staff workspace + admin", "SEO and AI-answer-engine optimization for high-traffic marketing sites", "Static export and edge-rendered OG images"],
    patterns: ["Admin-managed CMS content parsed through zod schemas", "proxy.ts (Next 16) for auth and redirects"],
    related: ["react", "typescript", "vercel", "tailwind", "authjs"],
  },
  {
    slug: "tailwind", name: "Tailwind CSS", group: "Frontend", icon: "layout", mono: "Tw", since: 2023, level: "Daily driver",
    summary: "Utility-first styling with design tokens. Most Gigabit products use Tailwind v4 with a shared token layer.",
    how: ["Design tokens with @theme for brand colours, type and spacing", "Radix UI primitives styled with Tailwind for accessible components", "Mobile-first PWAs and admin dashboards"],
    related: ["react", "nextjs"],
  },
  {
    slug: "redux", name: "Redux Toolkit", group: "Frontend", icon: "boxes", mono: "RTK", since: 2023, level: "Production",
    summary: "Client state for real-time apps where many components react to the same live events.",
    how: ["Auction, auth and notification slices in BikeBid", "Cart and order state in Medicare Point"],
    related: ["react", "socketio"],
  },
  {
    slug: "threejs", name: "Three.js", group: "Frontend", icon: "sparkles", mono: "3D", since: 2026, level: "Working knowledge",
    summary: "WebGL for the 3D scenes on this portfolio: an extruded Arabic Alif, orbiting tech nodes and a particle field, all tuned to stay fast on phones.",
    how: ["Extruded SVG shapes and instanced geometry", "Pausing the render loop when the canvas leaves the screen", "Respecting prefers-reduced-motion with a still frame"],
    related: ["react", "typescript"],
  },
  // ---------- Backend
  {
    slug: "nestjs", name: "NestJS", group: "Backend", icon: "server", mono: "Ne", since: 2025, level: "Daily driver",
    summary: "My go-to for large, modular APIs. The Giga Rental System API is NestJS 11 with tenant-aware modules for catalog, inventory, operations, CRM and payments.",
    how: ["Module-per-domain architecture with guards for JWT and RBAC", "BullMQ processors and Socket.IO gateways inside the same app", "Tenant resolution from trusted context, never from client input"],
    related: ["nodejs", "typescript", "postgresql", "bullmq", "socketio", "prisma"],
  },
  {
    slug: "nodejs", name: "Node.js", group: "Backend", icon: "server", mono: "Node", since: 2022, level: "Daily driver",
    summary: "The runtime under nearly every backend I run — APIs, workers, cron jobs and build tooling.",
    how: ["REST APIs, background workers and scheduled jobs", "Streaming media processing (sharp, ffmpeg) on a VPS", "Standalone Next.js builds in Docker"],
    related: ["nestjs", "express", "typescript", "docker"],
  },
  {
    slug: "express", name: "Express.js", group: "Backend", icon: "server", mono: "Ex", since: 2023, level: "Production",
    summary: "Lightweight APIs where a full framework would be overkill: the PSW Energy portal backend, the call center API and BikeBid.",
    how: ["JWT auth in httpOnly cookies and role-guarded routes", "express-validator input validation", "WebSocket servers alongside REST"],
    related: ["nodejs", "drizzle", "mysql", "postgresql"],
  },
  {
    slug: "laravel", name: "Laravel", group: "Backend", icon: "server", mono: "La", since: 2023, level: "Production",
    summary: "The framework behind H360 Hospital ERP — eleven integrated modules from OPD to HRMS running across multiple hospitals.",
    how: ["Backend modules for clinical, billing and inventory workflows", "REST APIs connecting the ERP to hospital websites and payment gateways", "Module-by-module rollout per hospital"],
    related: ["php", "oracle", "mysql"],
  },
  {
    slug: "rest-api", name: "REST API Design", group: "Backend", icon: "shield", mono: "API", since: 2022, level: "Daily driver",
    summary: "Clean, versionable, secure HTTP APIs — the contract between every frontend and backend I've built.",
    how: ["Resource-oriented endpoints with consistent errors and pagination", "Idempotency keys for payments and bids", "Signature-verified webhooks with constant-time comparison"],
    related: ["nestjs", "express", "stripe"],
  },
  // ---------- Data
  {
    slug: "postgresql", name: "PostgreSQL", group: "Data", icon: "database", mono: "PG", since: 2024, level: "Daily driver",
    summary: "My primary database. Multi-tenant SaaS, credit ledgers, booking engines and client portals all sit on Postgres.",
    how: ["Normalized schemas designed for tenant isolation", "Row locks and advisory locks for concurrency-safe money and capacity writes", "Migrations that run automatically on deploy"],
    patterns: ["Append-only credit ledger, balance = SUM(ledger)", "Holds with expiry recounted inside the transaction"],
    related: ["sql", "prisma", "drizzle", "supabase", "redis"],
  },
  {
    slug: "oracle", name: "Oracle Database", group: "Data", icon: "database", mono: "Ora", since: 2023, level: "Production",
    summary: "The database under H360 Hospital ERP. I optimized Oracle queries for heavy clinical and billing workloads in production.",
    how: ["Query tuning for billing and clinical reports", "Production data fixes during hospital go-lives", "Integrations with hospital websites"],
    related: ["sql", "laravel", "php"],
  },
  {
    slug: "mysql", name: "MySQL", group: "Data", icon: "database", mono: "My", since: 2023, level: "Production",
    summary: "Relational store for the call center management platform and several Laravel projects.",
    how: ["RBAC-aware schemas for five role levels", "Reporting queries for agent performance dashboards"],
    related: ["sql", "express", "laravel"],
  },
  {
    slug: "mongodb", name: "MongoDB", group: "Data", icon: "database", mono: "Mo", since: 2023, level: "Working knowledge",
    summary: "Document store for my earlier MERN projects, including the Medicare Point health platform.",
    how: ["Order, prescription and inventory collections", "Express + MongoDB APIs behind React SPAs"],
    related: ["nodejs", "express", "react"],
  },
  {
    slug: "supabase", name: "Supabase", group: "Data", icon: "cloud", mono: "Sb", since: 2025, level: "Production",
    summary: "Postgres, auth, storage and realtime in one — used for venue PWAs, civic platforms, booking engines and a solar company's website rebuild.",
    how: ["Row Level Security policies per role", "Private storage buckets with signed URLs", "Database functions for concurrency-critical booking logic"],
    related: ["postgresql", "nextjs", "vercel"],
  },
  {
    slug: "prisma", name: "Prisma", group: "Data", icon: "database", mono: "Pr", since: 2024, level: "Daily driver",
    summary: "Typed ORM for most of my Next.js and NestJS products: VectorWiz, FormBridge, Giga Rental System and BikeBid.",
    how: ["Schema-first modelling with committed migrations", "Seed scripts for catalog and demo data", "Raw SQL escapes for locks and ledgers"],
    related: ["postgresql", "typescript", "nestjs"],
  },
  {
    slug: "drizzle", name: "Drizzle ORM", group: "Data", icon: "database", mono: "Dz", since: 2025, level: "Production",
    summary: "SQL-first typed ORM for the PSW Energy client portal, a sign company's ops platform and a dental practice platform.",
    how: ["Typed schema with SQL migrations checked into the repo", "Shared schema package between API and frontend"],
    related: ["postgresql", "typescript", "express"],
  },
  {
    slug: "elasticsearch", name: "Elasticsearch", group: "Data", icon: "search", mono: "ES", since: 2025, level: "Working knowledge",
    summary: "Catalog and availability search in the Giga Rental System.",
    how: ["Indexing products and bundles per tenant", "Fast filtered search for rental availability"],
    related: ["nestjs", "postgresql"],
  },
  // ---------- Realtime & jobs
  {
    slug: "redis", name: "Redis", group: "Realtime & Jobs", icon: "zap", mono: "Rd", since: 2024, level: "Daily driver",
    summary: "Caching, pub/sub and the backbone of my job queues. Redis keeps real-time features fast and horizontally scalable.",
    how: ["Socket.IO Redis adapter so live updates work across instances", "Caching auction and session metadata", "Rate limiting and queue storage for BullMQ"],
    related: ["bullmq", "socketio", "nodejs"],
  },
  {
    slug: "bullmq", name: "BullMQ", group: "Realtime & Jobs", icon: "zap", mono: "BQ", since: 2024, level: "Daily driver",
    summary: "Reliable background jobs: CRM syncs, file integrations, email outboxes and scheduled automations.",
    how: ["Monday.com and Google Drive sync workers for the PSW Energy portal", "Transactional outbox for notifications", "Queue analytics surfaced in admin dashboards"],
    related: ["redis", "nestjs", "nodejs"],
  },
  {
    slug: "socketio", name: "Socket.IO", group: "Realtime & Jobs", icon: "zap", mono: "IO", since: 2024, level: "Daily driver",
    summary: "Live updates for auctions, tickets, rentals and notifications.",
    how: ["Real-time bidding with anti-sniping in BikeBid", "Live ticket and notification events in client portals", "Redis adapter for multi-instance scaling"],
    related: ["redis", "nodejs", "nestjs"],
  },
  // ---------- Platform & DevOps
  {
    slug: "docker", name: "Docker", group: "Platform & DevOps", icon: "boxes", mono: "Dk", since: 2024, level: "Daily driver",
    summary: "Every backend I run ships as a container, with migrations applied automatically when it starts.",
    how: ["Multi-stage Dockerfiles for Next.js standalone and NestJS", "docker compose stacks for app + Postgres + Redis + workers", "Entry-point scripts that migrate on boot"],
    related: ["dokploy", "nodejs", "github"],
  },
  {
    slug: "dokploy", name: "Dokploy", group: "Platform & DevOps", icon: "rocket", mono: "Dp", since: 2025, level: "Production",
    summary: "Self-hosted PaaS on our VPSes. I supervise build and release for several Gigabit products on Dokploy.",
    how: ["Push-to-deploy from main with Traefik TLS", "Compose stacks for app, worker and database", "Environment management per product"],
    related: ["docker", "github"],
  },
  {
    slug: "vercel", name: "Vercel", group: "Platform & DevOps", icon: "cloud", mono: "▲", since: 2023, level: "Daily driver",
    summary: "Hosting for Next.js marketing sites, PWAs and SaaS front ends, with cron jobs and edge functions.",
    how: ["Preview deployments for every pull request", "Vercel Cron for expiry and lifecycle jobs", "Edge-rendered OG images"],
    related: ["nextjs", "github"],
  },
  {
    slug: "turborepo", name: "Turborepo", group: "Platform & DevOps", icon: "boxes", mono: "Tr", since: 2025, level: "Production",
    summary: "Monorepos with shared UI, realtime and config packages — used for the rental SaaS and the venue membership platform.",
    how: ["pnpm workspaces with cached builds", "Shared design-token and UI packages across apps"],
    related: ["typescript", "nextjs"],
  },
  {
    slug: "github", name: "Git & GitHub", group: "Platform & DevOps", icon: "gitBranch", mono: "Git", since: 2022, level: "Daily driver",
    summary: "4,000+ commits across Gigabit's GitHub organizations in 2026 alone, plus 80 public repositories of my own. As lead I review every pull request.",
    how: ["Pull-request reviews to enforce coding standards", "GitHub Actions CI: lint, typecheck, unit and database tests", "Branch-per-feature with preview deployments"],
    related: ["docker", "vercel", "dokploy"],
  },
  // ---------- Integrations
  {
    slug: "stripe", name: "Stripe", group: "Integrations", icon: "shield", mono: "St", since: 2024, level: "Daily driver",
    summary: "Payments across most of my SaaS work: subscriptions, credit packs, ticketing, deposits and donations.",
    how: ["Payment Element kept on our own pages", "Subscriptions, PaymentIntents and Checkout", "Signature-verified, idempotent webhooks as the single writer of payment truth"],
    related: ["rest-api", "nextjs", "postgresql"],
  },
  {
    slug: "authjs", name: "Auth.js", group: "Integrations", icon: "shield", mono: "Au", since: 2025, level: "Production",
    summary: "Authentication for Next.js products: OAuth, email magic links and staff passwords.",
    how: ["Edge-safe split config with JWT sessions", "Passwordless magic links for clients", "Role-based route protection"],
    related: ["nextjs", "resend"],
  },
  {
    slug: "resend", name: "Resend", group: "Integrations", icon: "mail", mono: "Rs", since: 2025, level: "Production",
    summary: "Transactional email with React Email templates at every important state change.",
    how: ["Templates for quotes, orders, bookings and receipts", "Outbox pattern so emails survive retries"],
    related: ["nextjs", "bullmq"],
  },
  // ---------- AI & tooling
  {
    slug: "ai-workflows", name: "AI-assisted engineering", group: "AI & Tooling", icon: "sparkles", mono: "AI", since: 2025, level: "Daily driver",
    summary: "I integrate LLMs into products and into how my team ships — from AI agents with recorded eval cassettes to Cursor and Claude in daily development.",
    how: ["Anthropic and OpenAI APIs inside production workflows", "Voice walkthrough → transcript → task lists for field teams", "Agent playbooks backed by tests"],
    related: ["typescript", "nextjs"],
  },
];

export const TECH_GROUPS: TechGroup[] = ["Languages", "Frontend", "Backend", "Data", "Realtime & Jobs", "Platform & DevOps", "Integrations", "AI & Tooling"];

export const getTech = (slug: string) => TECH.find((t) => t.slug === slug);

const ALIASES: Record<string, string> = {
  "react.js": "react", redux: "redux", "express.js": "express", git: "github", github: "github",
  "rest api": "rest-api", "openai apis": "ai-workflows", claude: "ai-workflows", cursor: "ai-workflows",
  "agentic workflows": "ai-workflows", "ci/cd": "github", "tailwind css": "tailwind",
};
/** Find a technology by its display name (used to link skill tags). */
export const findTech = (label: string) => {
  const k = label.toLowerCase();
  return TECH.find((t) => t.name.toLowerCase() === k) || (ALIASES[k] ? getTech(ALIASES[k]) : undefined);
};
