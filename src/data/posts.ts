import type { Media } from "./projects";

export type Block =
  | { t: "lead" | "p" | "h2" | "quote"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "embed"; media: Media; caption?: string };

export type Post = {
  slug: string;
  title: string;
  category: string;
  /** reading time, counted from the text */
  read: string;
  date: string;
  excerpt: string;
  cover: Media;
  content: Block[];
};

const DRAFTS: Omit<Post, "read">[] = [
  {
    slug: "harness-engineering-coding-agents",
    title: "Harness Engineering: The Setup Around a Coding Agent Matters More Than the Model",
    category: "AI Engineering",
    date: "Dec 2026",
    excerpt: "Frontier models are getting closer to each other. What now decides the quality of agent-written code is the harness you build around it.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "A year ago the first question about any coding agent was which model it ran on. Today I care far more about what surrounds the model: the context it gets, the tools it may call, the checks its work has to pass, and the place it runs." },
      { t: "p", text: "In November 2026 Gartner named harness engineering as one of the top software engineering trends for the coming years. Its prediction is that by 2028, organizations with AI coding harness infrastructure will see 60% fewer post-deployment defects than those without, and that the harness will matter more to output quality than the choice of model as frontier models converge." },
      { t: "h2", text: "What a harness actually is" },
      { t: "p", text: "A harness is everything an agent touches between your prompt and a merged pull request. None of it is exotic. Most of it is the same discipline we already expect from human engineers, written down so a machine can follow it." },
      { t: "ul", items: ["Context: project rules, architecture notes and conventions the agent reads before it starts.", "Tools: a small, well-described set of actions, such as running tests, querying a schema or opening a PR.", "Checks: type checks, linters, unit tests and evals that every change has to pass.", "Boundaries: a sandbox, scoped credentials and clear limits on what can reach production."] },
      { t: "h2", text: "Why it beats model shopping" },
      { t: "p", text: "Swapping models changes the voice of the output. A good harness changes whether the output is correct. When an agent can run the tests itself, read the failure and try again, the loop catches most mistakes before a reviewer ever sees them." },
      { t: "quote", text: "An agent is only as reliable as the feedback it gets before it says it is done." },
      { t: "h2", text: "Where I would start" },
      { t: "ul", items: ["Write a short rules file for the repo: stack, folder layout, naming, what never to touch.", "Make the full test and type-check run one command, so the agent always uses it.", "Give the agent a sandboxed environment with its own database, never shared credentials.", "Review the diff, not the chat. The pull request is still the unit of trust."] },
      { t: "p", text: "None of this needs a new framework. It needs the same care we put into CI, pointed at a new kind of contributor." },
    ],
  },
  {
    slug: "eval-driven-development-ai-agents",
    title: "Eval-Driven Development: Testing AI Agents Like Real Software",
    category: "AI Engineering",
    date: "Dec 2026",
    excerpt: "Unit tests tell you the code runs. Evals tell you the agent still does the right thing. Here is how I think about building them in from day one.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Agents fail quietly. The code compiles, the API returns 200, and the answer is still wrong. Evals are how you catch that before your users do." },
      { t: "p", text: "Gartner expects eval-driven development to go from less than 20% of software engineering teams in 2026 to 70% by 2028. That matches what I see: as soon as an agent does something that matters, people start asking how you know it still works after the next prompt change." },
      { t: "h2", text: "Tests versus evals" },
      { t: "p", text: "A unit test checks a fixed input against a fixed output. An eval checks behaviour across a set of realistic cases where more than one answer can be right. You need both. Tests protect the plumbing; evals protect the judgement." },
      { t: "h2", text: "Building the first eval set" },
      { t: "ul", items: ["Collect 20 to 50 real tasks the agent must handle, including the awkward ones.", "Write down what a good result looks like for each, as checks rather than one exact string.", "Grade with code where you can: did it call the right tool, with valid arguments, in the right order?", "Use a model as a grader only for the parts code cannot judge, and spot-check its grades."] },
      { t: "h2", text: "Make it part of the loop" },
      { t: "p", text: "Run the evals on every change to a prompt, a tool description or a model version, the same way CI runs tests on every commit. Track the score over time. A drop of a few points is a regression, even if every unit test is green." },
      { t: "quote", text: "If you cannot measure an agent, you are not changing it. You are gambling with it." },
      { t: "p", text: "The goal is not a perfect score. It is knowing, before you ship, whether today's change made things better or worse." },
    ],
  },
  {
    slug: "mcp-connecting-agents-to-real-systems",
    title: "MCP in Practice: Connecting AI Agents to Real Systems",
    category: "AI Engineering",
    date: "Dec 2026",
    excerpt: "The Model Context Protocol has become the common way to give agents tools and data. Some practical notes on designing servers that agents can actually use.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Every agent I build eventually needs to reach something real: a database, a CRM, a calendar, an internal API. The Model Context Protocol gives that connection one shape, so a tool built once works across many clients." },
      { t: "p", text: "Anthropic released MCP in November 2024. It connects clients, such as chat apps, IDEs and coding agents, to servers that expose data and tools. It is often described as the USB-C port for AI apps, and in 2026 it has become the default way most tools plug into agents." },
      { t: "h2", text: "Design tools for an agent, not a human" },
      { t: "p", text: "A human can skim a messy API and guess. An agent reads your tool names and descriptions literally. Clear names, tight argument schemas and short, precise descriptions do more for reliability than any prompt trick." },
      { t: "ul", items: ["One tool per clear action, rather than one tool with ten modes.", "Return only what the agent needs next, not the whole record.", "Make errors readable, so the agent can fix its own call and retry.", "Prefer read tools first; add write tools once you trust the flow."] },
      { t: "h2", text: "Start inside your own walls" },
      { t: "p", text: "Most real MCP use today is internal. When you control both the server and the client, you can build for what that client supports. Public servers have to work with the weakest client, and some newer features are still not supported everywhere." },
      { t: "h2", text: "Treat security as part of the design" },
      { t: "p", text: "An MCP server is a door into your systems. Scope credentials per user, log every call, keep destructive actions behind a confirmation, and run servers inside a boundary you trust. The protocol makes connecting easy; deciding what should be connected is still your job." },
      { t: "quote", text: "The hard part is rarely the protocol. It is deciding what the agent should see and what it should be allowed to do." },
    ],
  },
  {
    slug: "nextjs-16-4-cache-components",
    title: "Next.js 16.4 and Cache Components: What Changes in the App Router",
    category: "Frontend",
    date: "Dec 2026",
    excerpt: "Caching in the App Router is becoming opt-in and explicit. A short guide to use cache, ensureStatic and the new prefetch controls.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Implicit caching was the part of the App Router that surprised people most. With Next.js 16.4, released in October 2026, the Next.js team now recommends Cache Components for every app, and says it will become the default in Next.js 17." },
      { t: "h2", text: "The idea in one line" },
      { t: "p", text: "You mark the parts of your component tree that may be cached with the use cache directive, and decide how long with cacheLife. The Next.js team describes it as a component-level version of the Cache-Control header. Everything you do not mark renders at request time." },
      { t: "p", text: "That means one page can mix a cached, prerendered article with a personal, request-time avatar, streamed in the same response. Caching stops being something that happens to you and becomes something you write." },
      { t: "h2", text: "New in 16.4" },
      { t: "ul", items: ["ensureStatic: a route or layout setting that fails the build if dynamic content sneaks into a page you want fully static.", "navigation() and prefetch(): ways to keep heavy cached content out of a prefetch until the user actually navigates.", "next upgrade --agent: guidance that lets a coding agent upgrade an app step by step and check that it still works.", "React 19.3, with stable View Transitions, plus smaller Turbopack bundles and caches."] },
      { t: "h2", text: "How I would adopt it" },
      { t: "p", text: "New apps from create-next-app already have it on, so start there. For an existing app, turn it on in a branch, mark your slow data functions with use cache first, and add ensureStatic to marketing and blog layouts so a stray dynamic call cannot quietly raise your server costs." },
      { t: "quote", text: "Explicit caching is more typing on day one and far less debugging on day ninety." },
    ],
  },
  {
    slug: "multi-tenant-architecture-healthcare-saas",
    title: "Designing Multi-Tenant Architecture for Healthcare SaaS",
    category: "Architecture",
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
      { t: "h2", text: "Keeping clinical data secure" },
      { t: "p", text: "Healthcare raises the stakes. Row-level filtering has to be enforced at the data layer, not left to individual queries, and every API call must resolve the tenant from a trusted source — never from client input alone." },
      { t: "quote", text: "The safest tenant filter is the one a developer cannot forget to write." },
      { t: "h2", text: "Where I'd start today" },
      { t: "p", text: "For most new healthcare SaaS, a shared schema with rigorously enforced tenant scoping and room to promote large tenants to their own database later gives the best balance of speed and safety. Build the isolation into the framework once, and every feature after that inherits it for free." },
    ],
  },
  {
    slug: "real-time-at-scale-socketio-redis-bullmq",
    title: "Real-Time at Scale with Socket.IO, Redis & BullMQ",
    category: "Real-Time",
    date: "Sep 2026",
    excerpt: "Wiring live updates and reliable background workers without overloading the main request path.",
    cover: { kind: "video" },
    content: [
      { t: "lead", text: "Real-time features feel like magic to users and like a scaling problem to engineers. The trick is to keep the live layer thin and push the heavy work off the request path." },
      { t: "p", text: "A reliable real-time stack usually has three parts: a socket layer for pushing updates, a cache / pub-sub layer so multiple server instances stay in sync, and a job queue so slow work never blocks a response." },
      { t: "h2", text: "Socket.IO for the live layer" },
      { t: "p", text: "Socket.IO handles the connection lifecycle and rooms. The key discipline is to emit small, specific events to specific rooms — not broadcast everything to everyone." },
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
    date: "Aug 2026",
    excerpt: "Indexing, execution plans, and where the real bottlenecks hide in hospital ERP data.",
    cover: { kind: "image" },
    content: [
      { t: "lead", text: "Clinical and billing data grows fast, and the queries behind a hospital ERP have to stay quick even as tables reach millions of rows." },
      { t: "p", text: "Most slow queries are not slow because of the database — they are slow because of how they ask for data. Reading the execution plan is the single most useful habit." },
      { t: "h2", text: "Start with the plan, not the guess" },
      { t: "p", text: "Before adding an index, look at what the optimizer is actually doing: full scans where you expected a seek, nested loops over huge sets, or sorts that spill to disk." },
      { t: "h2", text: "Index with intent" },
      { t: "ul", items: ["Composite indexes matched to real filter + sort patterns", "Avoid over-indexing write-heavy tables", "Watch for implicit type conversions that disable indexes"] },
      { t: "p", text: "Tuning is iterative: measure, change one thing, measure again. The bottleneck is rarely where you first think it is." },
    ],
  },
  {
    slug: "structuring-nestjs-nextjs-for-scale",
    title: "Structuring a NestJS + Next.js Project for Scale",
    category: "Backend",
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

/** reading time at 200 words a minute, so it always matches the text */
function readTime(blocks: Block[]) {
  const text = blocks.map((b) => (b.t === "ul" ? b.items.join(" ") : b.t === "embed" ? (b.caption ?? "") : b.text)).join(" ");
  return `${Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200))} min`;
}

export const POSTS: Post[] = DRAFTS.map((p) => ({ ...p, read: readTime(p.content) }));
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
