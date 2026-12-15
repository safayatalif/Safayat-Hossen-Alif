import type { Media } from "./projects";

export type Block =
  | { t: "lead" | "p" | "h2" | "quote"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "embed"; media: Media; caption?: string };

export type Post = {
  slug: string;
  title: string;
  category: string;
  read: string;
  date: string;
  excerpt: string;
  cover: Media;
  content: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "multi-tenant-architecture-healthcare-saas",
    title: "Designing Multi-Tenant Architecture for Healthcare SaaS",
    category: "Architecture",
    read: "8 min",
    date: "Oct 2026",
    excerpt:
      "How to isolate tenants, share schemas safely, and keep clinical data secure as a platform scales across many hospital clients.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Building SaaS for hospitals means two things are always true at once: every client wants it to feel like their own system, and none of them can ever see another's data. Multi-tenancy is how you deliver both from a single codebase." },
      { t: "p", text: "When I started working on hospital systems, each deployment was effectively its own install. That works for a handful of sites, but it does not scale: every fix has to be rolled out everywhere by hand, and the cost of onboarding a new client stays high. Multi-tenant architecture flips that — one application, one deployment, many isolated tenants." },
      { t: "h2", text: "Choosing an isolation model" },
      { t: "p", text: "There are three common approaches, and the right answer depends on how strict your data boundaries need to be and how many tenants you expect." },
      { t: "ul", items: ["Shared schema with a tenant ID on every row — simplest, cheapest, needs disciplined query filters.", "Schema per tenant — stronger isolation, more migration overhead.", "Database per tenant — maximum isolation, highest operational cost."] },
      { t: "embed", media: { kind: "image" }, caption: "Fig 1 — Tenant isolation models compared" },
      { t: "h2", text: "Keeping clinical data secure" },
      { t: "p", text: "Healthcare raises the stakes. Row-level filtering has to be enforced at the data layer, not left to individual queries, and every API call must resolve the tenant from a trusted source — never from client input alone." },
      { t: "quote", text: "The safest tenant filter is the one a developer cannot forget to write." },
      { t: "p", text: "A short walkthrough is often clearer than paragraphs of theory, so this is where a screen recording of the request lifecycle fits well:" },
      { t: "embed", media: { kind: "video" }, caption: "Walkthrough — tracing a request from gateway to tenant-scoped query" },
      { t: "h2", text: "Where I'd start today" },
      { t: "p", text: "For most new healthcare SaaS, a shared schema with rigorously enforced tenant scoping and room to promote large tenants to their own database later gives the best balance of speed and safety. Build the isolation into the framework once, and every feature after that inherits it for free." },
    ],
  },
  {
    slug: "real-time-at-scale-socketio-redis-bullmq",
    title: "Real-Time at Scale with Socket.IO, Redis & BullMQ",
    category: "Real-Time",
    read: "10 min",
    date: "Sep 2026",
    excerpt: "Wiring live updates and reliable background workers without overloading the main request path.",
    cover: { kind: "video" },
    content: [
      { t: "lead", text: "Real-time features feel like magic to users and like a scaling problem to engineers. The trick is to keep the live layer thin and push the heavy work off the request path." },
      { t: "p", text: "A reliable real-time stack usually has three parts: a socket layer for pushing updates, a cache / pub-sub layer so multiple server instances stay in sync, and a job queue so slow work never blocks a response." },
      { t: "h2", text: "Socket.IO for the live layer" },
      { t: "p", text: "Socket.IO handles the connection lifecycle and rooms. The key discipline is to emit small, specific events to specific rooms — not broadcast everything to everyone." },
      { t: "embed", media: { kind: "image" }, caption: "Event flow across socket rooms" },
      { t: "h2", text: "Redis to keep instances in sync" },
      { t: "p", text: "Once you run more than one server instance, in-memory state is a trap. Redis as a pub/sub backplane (and cache) lets every instance see the same events and state." },
      { t: "h2", text: "BullMQ for the heavy lifting" },
      { t: "ul", items: ["Offload emails, PDFs, and syncs to background workers", "Retry with backoff instead of failing a request", "Keep the API fast and predictable under load"] },
      { t: "p", text: "Put together, the request path stays fast, the live layer stays light, and the slow work happens where it belongs." },
    ],
  },
  {
    slug: "optimizing-oracle-queries-clinical-workflows",
    title: "Optimizing Oracle Queries for Clinical Workflows",
    category: "Databases",
    read: "7 min",
    date: "Aug 2026",
    excerpt: "Indexing, execution plans, and where the real bottlenecks hide in hospital ERP data.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Clinical and billing data grows fast, and the queries behind a hospital ERP have to stay quick even as tables reach millions of rows." },
      { t: "p", text: "Most slow queries are not slow because of the database — they are slow because of how they ask for data. Reading the execution plan is the single most useful habit." },
      { t: "h2", text: "Start with the plan, not the guess" },
      { t: "p", text: "Before adding an index, look at what the optimizer is actually doing: full scans where you expected a seek, nested loops over huge sets, or sorts that spill to disk." },
      { t: "embed", media: { kind: "image" }, caption: "Reading an execution plan" },
      { t: "h2", text: "Index with intent" },
      { t: "ul", items: ["Composite indexes matched to real filter + sort patterns", "Avoid over-indexing write-heavy tables", "Watch for implicit type conversions that disable indexes"] },
      { t: "p", text: "Tuning is iterative: measure, change one thing, measure again. The bottleneck is rarely where you first think it is." },
    ],
  },
  {
    slug: "structuring-nestjs-nextjs-for-scale",
    title: "Structuring a NestJS + Next.js Project for Scale",
    category: "Backend",
    read: "9 min",
    date: "Jul 2026",
    excerpt: "How I organize modules, shared types, and APIs across a full-stack TypeScript codebase.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "A full-stack TypeScript codebase is a gift — one language, shared types — but only if you structure it so the two halves help each other instead of drifting apart." },
      { t: "p", text: "I lean on feature modules in NestJS, a shared types package the frontend imports, and a clear API contract so Next.js always knows the shape of its data." },
      { t: "h2", text: "Feature modules over layers" },
      { t: "p", text: "Grouping by feature (not by technical layer) keeps related code together and makes ownership obvious as a team grows." },
      { t: "ul", items: ["Shared DTO / types package for end-to-end safety", "Thin controllers, rich services", "Consistent error and response envelopes"] },
      { t: "p", text: "The payoff is velocity: new features slot in predictably, and the frontend rarely breaks on a backend change." },
    ],
  },
  {
    slug: "from-implementation-engineer-to-lead",
    title: "From Implementation Engineer to Lead: What Changed",
    category: "Career",
    read: "5 min",
    date: "Jun 2026",
    excerpt: "Lessons from moving from on-site ERP rollouts to leading engineering delivery.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Starting close to the user — implementing and training hospital staff on a live ERP — shaped how I lead engineering today." },
      { t: "p", text: "Implementation teaches you that software is judged by the workflow it enables, not the code it contains. Carrying that into a lead role keeps the team focused on outcomes." },
      { t: "h2", text: "What actually changed" },
      { t: "ul", items: ["Thinking in delivery, not just features", "Protecting quality through PR reviews and standards", "Breaking ambiguous asks into shippable tasks"] },
      { t: "p", text: "The through-line is the same: understand the real problem, then build the simplest reliable thing that solves it." },
    ],
  },
  {
    slug: "shipping-faster-with-ai-assisted-workflows",
    title: "Shipping Faster with AI-Assisted Workflows",
    category: "AI Engineering",
    read: "7 min",
    date: "May 2026",
    excerpt: "How I use Cursor, Claude, and OpenAI APIs to boost velocity without losing code quality.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "AI tools are a force multiplier when you treat them as a fast pair, not an autopilot. Velocity goes up; the bar for quality stays exactly where it was." },
      { t: "p", text: "I use AI to scaffold, refactor, and explore options quickly — then review everything with the same rigor as any other code." },
      { t: "ul", items: ["Scaffolding boilerplate and tests", "Exploring alternative designs fast", "Reviewing — never blindly accepting — generated code"] },
      { t: "p", text: "The engineer stays accountable for what ships. AI just removes the friction between an idea and a reviewable draft." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
