import type { Media } from "./projects";
import { countWords, parseArticle, type Block } from "@/lib/article";
import checkAiAgentSkillsBeforeInstall from "@/content/blog/check-ai-agent-skills-before-install";
import runQwenLocallyOllama from "@/content/blog/run-qwen-locally-ollama";
import harnessEngineeringCodingAgents from "@/content/blog/harness-engineering-coding-agents";
import evalDrivenDevelopmentAiAgents from "@/content/blog/eval-driven-development-ai-agents";
import mcpConnectingAgentsToRealSystems from "@/content/blog/mcp-connecting-agents-to-real-systems";
import nextjs164CacheComponents from "@/content/blog/nextjs-16-4-cache-components";
import multiTenantArchitectureHealthcareSaas from "@/content/blog/multi-tenant-architecture-healthcare-saas";
import realTimeAtScaleSocketioRedisBullmq from "@/content/blog/real-time-at-scale-socketio-redis-bullmq";
import optimizingOracleQueriesClinicalWorkflows from "@/content/blog/optimizing-oracle-queries-clinical-workflows";
import structuringNestjsNextjsForScale from "@/content/blog/structuring-nestjs-nextjs-for-scale";
import fromImplementationEngineerToLead from "@/content/blog/from-implementation-engineer-to-lead";
import shippingFasterWithAiAssistedWorkflows from "@/content/blog/shipping-faster-with-ai-assisted-workflows";

export type Post = {
  slug: string;
  title: string;
  /** for the footer list, when the title up to its colon is too long for one line */
  short?: string;
  /** browser and search title, 60 characters at most */
  metaTitle: string;
  /** search description, 120 to 160 characters */
  metaDescription: string;
  keywords: string[];
  category: string;
  /** shown on the page */
  date: string;
  /** the day it went live (YYYY-MM-DD), or only the month (YYYY-MM) where the day is not known */
  published: string;
  /** last real change to the text (YYYY-MM-DD) */
  updated: string;
  excerpt: string;
  /** the answer in two or three sentences, shown at the top and easy to quote */
  answer: string;
  faq: { q: string; a: string }[];
  sources: { title: string; url: string }[];
  related: string[];
  cover: Media;
  content: Block[];
  /** projects the text links to */
  projects: string[];
  /** reading time and word count, counted from the text */
  read: string;
  words: number;
};

type Draft = Omit<Post, "content" | "projects" | "read" | "words"> & { body: string };

const DRAFTS: Draft[] = [
  {
    slug: "check-ai-agent-skills-before-install",
    title: "How to Check an AI Agent Skill Before You Install It",
    short: "Check an AI Agent Skill",
    metaTitle: "How to Check an AI Agent Skill Before You Install It",
    metaDescription: "About 10,000 fake agent skills reached skills.sh in December 2026. See how the attack worked and check a skill in five steps before you install it.",
    keywords: ["AI agent skills security", "malicious agent skills", "skills.sh malware", "SKILL.md", "Claude Code skills"],
    category: "AI Engineering",
    date: "Dec 2026",
    published: "2026-12-27",
    updated: "2026-12-27",
    excerpt: "Thousands of fake skills for AI coding agents reached a popular directory this month, some with passing security badges. Five steps to check one yourself.",
    answer:
      "Find the author's real repository, clone it without installing, and read SKILL.md and every script in the folder. Stop if there is an order to run a script first, a node_modules folder or code you can't read. Then install the exact commit you read, and read the difference before each update. A high rank or a passed audit is not proof.",
    faq: [
      { q: "Are AI agent skills safe to use?", a: "Many are, but a skill runs with the permissions of your agent. Treat it like any other code from the internet: know the author, read it, and install a fixed version." },
      { q: "Can a skill without scripts be harmful?", a: "Yes. SKILL.md is an instruction to your agent, so plain text can tell it to download something or to send data somewhere. Read the text as carefully as the code." },
      { q: "Is a security scanner enough?", a: "No, though it helps. JFrog read the results for 6,247 listings in this campaign: Gen had rated 6,066 of them safe, Socket 4,212 and Snyk 3,383. Snyk says its own scans flagged every campaign skill it could recover, and that it is looking into the difference." },
      { q: "Are Mac and Linux users affected?", a: "The password stealer in this campaign was made for Windows, and it could also reach a Windows drive that is connected to Linux, as in WSL. Remove the skill on every system, because later versions also sent details about Mac and Linux computers." },
    ],
    sources: [
      { title: "JFrog Security Research: LeaderboardCoup, malicious skills on skills.sh (21 to 24 December 2026)", url: "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/" },
      { title: "Vercel: Security bulletin on malicious agent skills (21 December 2026)", url: "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh" },
      { title: "VentureBeat: Three passing audits nearly five hours after malware was added (23 December 2026)", url: "https://venturebeat.com/ai/vercel-still-showed-three-passing-security-audits-for-an-ai-agent-skill-nearly-five-hours-after-malware-was-added" },
      { title: "Snyk: LeaderboardCoup, malicious skills on skills.sh (22 December 2026)", url: "https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/" },
      { title: "StepSecurity: Fake AI agent skills topped skills.sh (22 December 2026)", url: "https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer" },
      { title: "skills.sh: Frequently asked questions", url: "https://skills.sh/docs/faq" },
      { title: "Vercel: The skills command line tool", url: "https://github.com/vercel-labs/skills" },
      { title: "Agent Skills: Specification", url: "https://agentskills.io/specification" },
      { title: "Claude Code: Skills", url: "https://code.claude.com/docs/en/skills" },
    ],
    related: ["harness-engineering-coding-agents", "mcp-connecting-agents-to-real-systems", "run-qwen-locally-ollama"],
    cover: { kind: "image" },
    body: checkAiAgentSkillsBeforeInstall,
  },
  {
    slug: "run-qwen-locally-ollama",
    title: "How to Run Qwen Locally: A Step-by-Step Setup With Ollama",
    metaTitle: "How to Run Qwen Locally With Ollama: Setup Guide",
    metaDescription: "Set up Qwen on your own computer with Ollama: which model fits your memory, the install commands, context and GPU checks, and how to call it from code.",
    keywords: ["run Qwen locally", "Qwen Ollama", "Qwen3.5", "Qwen4", "local LLM setup"],
    category: "AI Engineering",
    date: "Dec 2026",
    published: "2026-12-23",
    updated: "2026-12-23",
    excerpt: "From an empty computer to a private AI model that answers in your terminal and your code. Which Qwen fits your memory, and every command you need.",
    answer:
      "To run Qwen locally, install Ollama, then run \"ollama run qwen3.5:4b\" in a terminal. The 4B model is a download of 3.3 to 4 GB and suits a computer with about 8 GB of free memory. Use \"ollama ps\" to check that it runs on your graphics card, and pick a smaller or larger size from there.",
    faq: [
      { q: "Can I run Qwen without a graphics card?", a: "Yes. The small sizes, such as qwen3.5:2b and qwen3.5:4b, also run on the processor alone. Answers take longer than with a graphics card." },
      { q: "How much memory do I need for Qwen4?", a: "Qwen4-35B-A3B is a 37 GB download in Ollama, so plan for 48 GB or more of graphics or shared memory. On a smaller computer, use Qwen3.5 in the 2B, 4B or 9B size." },
      { q: "Is Qwen free for commercial use?", a: "The model cards of Qwen3.5-4B, Qwen3.8-27B and Qwen4-35B-A3B list the Apache 2.0 license, which allows commercial use. Check the card of the exact model you download, because licenses can differ." },
      { q: "Does a local Qwen model need the internet?", a: "Only to install Ollama and download the model. After that it answers offline." },
    ],
    sources: [
      { title: "Qwen: Qwen4-35B-A3B model card", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B" },
      { title: "Qwen: Qwen3.5-4B model card", url: "https://huggingface.co/Qwen/Qwen3.5-4B" },
      { title: "Qwen: Qwen3.8-27B model card", url: "https://huggingface.co/Qwen/Qwen3.8-27B" },
      { title: "Ollama library: Qwen3.5 sizes", url: "https://ollama.com/library/qwen3.5/tags" },
      { title: "Ollama: Download and install", url: "https://ollama.com/download" },
      { title: "Ollama: Context length", url: "https://docs.ollama.com/context-length" },
      { title: "Ollama: OpenAI compatibility", url: "https://docs.ollama.com/api/openai-compatibility" },
      { title: "Ollama: Thinking", url: "https://ollama.com/blog/thinking" },
      { title: "Ollama: FAQ on GPU use, storage, network and privacy", url: "https://docs.ollama.com/faq" },
      { title: "LM Studio: System requirements", url: "https://lmstudio.ai/docs/app/system-requirements" },
      { title: "llama.cpp: Qwen3.5-4B GGUF files", url: "https://huggingface.co/ggml-org/Qwen3.5-4B-GGUF" },
    ],
    related: ["eval-driven-development-ai-agents", "harness-engineering-coding-agents", "mcp-connecting-agents-to-real-systems"],
    cover: { kind: "image" },
    body: runQwenLocallyOllama,
  },
  {
    slug: "harness-engineering-coding-agents",
    title: "Harness Engineering: The Setup Around a Coding Agent Matters More Than the Model",
    metaTitle: "Harness Engineering for AI Coding Agents: A Guide",
    metaDescription: "Learn what an AI coding harness is, its four layers (context, tools, checks, boundaries), and how to add one to an existing codebase in five steps.",
    keywords: ["harness engineering", "AI coding agents", "AGENTS.md", "agent sandboxing", "coding agent setup"],
    category: "AI Engineering",
    date: "Dec 2026",
    published: "2026-12-16",
    updated: "2026-12-23",
    excerpt: "How to set up context, tools, checks and limits around a coding agent, so it finds its own mistakes before you review them.",
    answer:
      "An AI coding harness is everything around the model that makes its code reliable: the context it reads, the tools it can call, the checks its work must pass and the sandbox it runs in. It matters more than the choice of model because it lets the agent find and fix its own mistakes before a person reviews them.",
    faq: [
      { q: "What is harness engineering?", a: "Harness engineering is the work of building the setup around an AI coding agent: project context, tools, automatic checks and safe limits. The goal is that wrong code gets caught and corrected before a person has to review it." },
      { q: "Do I need a special framework to build a harness?", a: "No. A short rules file, one command that runs all checks, and a container with a test database cover most of it. These help human developers as well." },
      { q: "What should go into an AGENTS.md file?", a: "Only facts and rules the agent cannot guess from the code: the stack, the check command, what never to touch, and links to deeper documents. Keep it short and move anything a linter can enforce into the linter." },
    ],
    sources: [
      { title: "Gartner: Top Strategic Technology Trends in Software Engineering for 2026 and Beyond", url: "https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond" },
      { title: "Anthropic: Writing effective tools for agents", url: "https://anthropic.com/engineering/writing-tools-for-agents" },
    ],
    related: ["eval-driven-development-ai-agents", "shipping-faster-with-ai-assisted-workflows", "mcp-connecting-agents-to-real-systems"],
    cover: { kind: "image" },
    body: harnessEngineeringCodingAgents,
  },
  {
    slug: "eval-driven-development-ai-agents",
    title: "Eval-Driven Development: Testing AI Agents Like Real Software",
    metaTitle: "Eval-Driven Development: How to Test AI Agents",
    metaDescription: "A practical guide to evals for AI agents: how they differ from unit tests, how many cases to start with, which grader to use, and pass@k explained.",
    keywords: ["eval-driven development", "AI agent evaluation", "LLM evals", "agent testing", "pass@k"],
    category: "AI Engineering",
    date: "Dec 2026",
    published: "2026-12-16",
    updated: "2026-12-23",
    excerpt: "How to test an agent whose answers vary: pick real cases, choose a grader, and run the set on every prompt change.",
    answer:
      "Eval-driven development means you test an AI agent against a set of realistic tasks and let the score decide whether a change ships. Start with 20 to 50 tasks taken from real failures, check the outcome instead of the exact steps, run each task several times, and run the set on every prompt, tool or model change.",
    faq: [
      { q: "What is the difference between an eval and a unit test?", a: "A unit test checks a fixed input against one exact result. An eval checks behavior on realistic tasks where several answers can be right, runs each task more than once and gives you a success rate." },
      { q: "How many eval cases do I need?", a: "20 to 50 simple tasks drawn from real failures are a good start. Add new cases whenever a user finds a problem." },
      { q: "Can a language model grade another model?", a: "Yes, for things code cannot judge, such as tone or completeness. Give it a clear rubric and compare its grades with a person's on a sample." },
    ],
    sources: [
      { title: "Anthropic: Demystifying evals for AI agents", url: "https://anthropic.com/engineering/demystifying-evals-for-ai-agents" },
      { title: "Gartner: Top Strategic Technology Trends in Software Engineering for 2026 and Beyond", url: "https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond" },
    ],
    related: ["harness-engineering-coding-agents", "mcp-connecting-agents-to-real-systems", "shipping-faster-with-ai-assisted-workflows"],
    cover: { kind: "image" },
    body: evalDrivenDevelopmentAiAgents,
  },
  {
    slug: "mcp-connecting-agents-to-real-systems",
    title: "MCP in Practice: Connecting AI Agents to Real Systems",
    metaTitle: "MCP in Practice: Connect AI Agents to Real Systems",
    metaDescription: "How to design MCP tools an AI agent can use, what changed in the stateless 2026-07-28 spec, when you need MCP at all, and how to keep a server safe.",
    keywords: ["Model Context Protocol", "MCP server", "MCP 2026-07-28", "AI agent tools", "MCP security"],
    category: "AI Engineering",
    date: "Dec 2026",
    published: "2026-12-16",
    updated: "2026-12-23",
    excerpt: "How to design MCP tools an agent can use, keep the server safe, and decide when you do not need MCP.",
    answer:
      "The Model Context Protocol (MCP) is an open standard that connects AI apps to tools and data through one common interface. A good MCP server offers a few tools built around real jobs, returns short and readable results, gives errors the agent can act on, and checks the user's permissions on the server.",
    faq: [
      { q: "What is MCP used for?", a: "MCP lets AI apps such as chat tools, IDEs and agents use external systems, for example databases, CRMs and internal APIs, through one shared protocol instead of a custom integration for each app." },
      { q: "What changed in the 2026-07-28 MCP specification?", a: "MCP became stateless. The initialize handshake and the session header were removed, requests describe themselves, and lists can be cached. Roots, Sampling, Logging and the HTTP+SSE transport are deprecated but keep working for at least twelve months." },
      { q: "Is MCP better than function calling?", a: "They solve different problems. Function calling is simpler for one agent in one codebase. MCP is worth it when several clients or teams need the same tools." },
    ],
    sources: [
      { title: "Model Context Protocol blog: the 2026-07-28 specification", url: "https://blog.modelcontextprotocol.io/posts/2026-07-28/" },
      { title: "Anthropic: Writing effective tools for agents", url: "https://anthropic.com/engineering/writing-tools-for-agents" },
      { title: "MCP specification version timeline", url: "https://hidekazu-konishi.com/entry/mcp_specification_version_timeline.html" },
    ],
    related: ["harness-engineering-coding-agents", "eval-driven-development-ai-agents", "multi-tenant-architecture-healthcare-saas"],
    cover: { kind: "image" },
    body: mcpConnectingAgentsToRealSystems,
  },
  {
    slug: "nextjs-16-4-cache-components",
    title: "Next.js 16.4 and Cache Components: What Changes in the App Router",
    metaTitle: "Next.js 16.4 Cache Components: A Practical Guide",
    metaDescription: "What changes in Next.js 16.4: use cache and cacheLife, ensureStatic, navigation() and prefetch(), with code examples and a safe migration order.",
    keywords: ["Next.js 16.4", "Cache Components", "use cache", "ensureStatic", "App Router caching"],
    category: "Frontend",
    date: "Dec 2026",
    published: "2026-12-16",
    updated: "2026-12-23",
    excerpt: "Caching in the App Router is becoming opt-in and explicit. A guide to use cache, ensureStatic and the new prefetch controls, with a migration plan.",
    answer:
      "Cache Components make caching in the Next.js App Router explicit: nothing is cached until you mark it with the \"use cache\" directive and choose a lifetime with cacheLife. Since version 16.4 the Next.js team recommends them for every app, new projects have them on by default, and they become the default in Next.js 17.",
    faq: [
      { q: "What are Cache Components in Next.js?", a: "Cache Components are a caching model where you mark components or functions with \"use cache\" and set how long the result may be reused. Everything else renders at request time, and one page can mix both." },
      { q: "How do I enable Cache Components?", a: "Set cacheComponents: true and partialPrefetching: true in next.config.ts. New apps made with create-next-app on 16.4 or later already have the model enabled." },
      { q: "What does ensureStatic do?", a: "It makes the build fail when dynamic content appears in a route that must stay static. You can set it on a page or on a layout to cover every page below it." },
    ],
    sources: [
      { title: "Next.js 16.4 release post", url: "https://nextjs.org/blog/next-16-4" },
    ],
    related: ["structuring-nestjs-nextjs-for-scale", "multi-tenant-architecture-healthcare-saas", "real-time-at-scale-socketio-redis-bullmq"],
    cover: { kind: "image" },
    body: nextjs164CacheComponents,
  },
  {
    slug: "multi-tenant-architecture-healthcare-saas",
    title: "Designing Multi-Tenant Architecture for Healthcare SaaS",
    metaTitle: "Multi-Tenant Architecture for Healthcare SaaS",
    metaDescription: "Compare silo, bridge and pool models for healthcare SaaS, enforce tenant isolation with PostgreSQL row-level security, and avoid three common mistakes.",
    keywords: ["multi-tenant architecture", "healthcare SaaS", "row-level security", "tenant isolation", "PostgreSQL RLS"],
    category: "Architecture",
    date: "Oct 2026",
    published: "2026-10",
    updated: "2026-12-23",
    excerpt: "How to isolate tenants, share schemas safely, and keep clinical data secure as a platform scales across many hospital clients.",
    answer:
      "For most new healthcare SaaS products, start with shared tables that carry a tenant ID, and let the database enforce the separation with row-level security. Take the tenant only from the signed-in session, log every access to patient data, and keep the option to move a large hospital to its own database later.",
    faq: [
      { q: "Which multi-tenant model is best for healthcare?", a: "There is no single best one. Shared tables with row-level security are the cheapest to run and update. A separate database per hospital gives the strongest separation and suits clients whose rules demand it." },
      { q: "Is row-level security enough to isolate tenants?", a: "It is a strong safety net, but only if the app connects with a role that is subject to the policies and sets the tenant for each transaction. You also have to cover files, caches, search indexes and background jobs." },
      { q: "Can one tenant move to its own database later?", a: "Yes, if you plan for it: use IDs that are unique across tenants and never join data between tenants." },
    ],
    sources: [
      { title: "AWS: Multi-tenant data isolation with PostgreSQL row-level security", url: "https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security" },
      { title: "AWS Prescriptive Guidance: Row-level security recommendations", url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/saas-multitenant-managed-postgresql/rls.html" },
      { title: "45 CFR 164.312: Technical safeguards", url: "https://www.law.cornell.edu/cfr/text/45/164.312" },
    ],
    related: ["optimizing-oracle-queries-clinical-workflows", "structuring-nestjs-nextjs-for-scale", "from-implementation-engineer-to-lead"],
    cover: { kind: "image" },
    body: multiTenantArchitectureHealthcareSaas,
  },
  {
    slug: "real-time-at-scale-socketio-redis-bullmq",
    title: "Real-Time at Scale with Socket.IO, Redis and BullMQ",
    metaTitle: "Real-Time Node.js: Socket.IO, Redis and BullMQ",
    metaDescription: "Build real-time Node.js apps that scale: Socket.IO rooms, Redis Streams or Pub/Sub, lost connections, safe BullMQ jobs and bids that arrive together.",
    keywords: ["Socket.IO scaling", "Redis Streams adapter", "BullMQ", "real-time Node.js", "background jobs"],
    category: "Real-Time",
    date: "Sep 2026",
    published: "2026-09",
    updated: "2026-12-23",
    excerpt: "Wiring live updates and reliable background workers without overloading the main request path.",
    answer:
      "To scale real-time features in Node.js, save to the database first, send small Socket.IO events to specific rooms, connect your server instances through a Redis adapter, and move slow work to BullMQ workers. Keep the real state in the database, so a lost event never means lost data.",
    faq: [
      { q: "Do I need Redis to use Socket.IO?", a: "Not with a single server. As soon as you run two or more instances, you need an adapter such as Redis so that events reach users connected to the other instances." },
      { q: "Should I use the Redis adapter or the Redis Streams adapter?", a: "For new projects the Streams adapter is the safer choice. It resumes after a short Redis outage without losing packets and supports connection state recovery." },
      { q: "Why should BullMQ jobs be idempotent?", a: "A worker can crash after doing the work but before marking the job as done, and then the job runs again. An idempotent job gives the same result when it runs twice, so nobody gets two emails or two charges." },
    ],
    sources: [
      { title: "Socket.IO: Redis Streams adapter", url: "https://socket.io/docs/v4/redis-streams-adapter/" },
      { title: "Socket.IO: Connection state recovery", url: "https://socket.io/docs/v4/connection-state-recovery/" },
      { title: "BullMQ: Going to production", url: "https://docs.bullmq.io/guide/going-to-production" },
    ],
    related: ["structuring-nestjs-nextjs-for-scale", "nextjs-16-4-cache-components", "multi-tenant-architecture-healthcare-saas"],
    cover: { kind: "video" },
    body: realTimeAtScaleSocketioRedisBullmq,
  },
  {
    slug: "optimizing-oracle-queries-clinical-workflows",
    title: "Optimizing Oracle Queries for Clinical Workflows",
    metaTitle: "Oracle Query Optimization for Hospital Systems",
    metaDescription: "A step-by-step way to fix slow Oracle queries in hospital ERP data: read the real plan, repair ignored indexes, correct statistics and measure again.",
    keywords: ["Oracle query optimization", "execution plan", "DBMS_XPLAN", "Oracle index not used", "hospital ERP"],
    category: "Databases",
    date: "Aug 2026",
    published: "2026-08",
    updated: "2026-12-23",
    excerpt: "Indexing, execution plans, and where the real bottlenecks hide in hospital ERP data.",
    answer:
      "To speed up a slow Oracle query, look at the plan that really ran with DBMS_XPLAN.DISPLAY_CURSOR and compare estimated rows with actual rows. The biggest gap shows the cause, which is usually a function or a hidden type conversion on an indexed column, stale statistics, or an application that sends too many queries.",
    faq: [
      { q: "Why is Oracle not using my index?", a: "The most common reasons are a function around the column, a hidden type conversion such as comparing a text column with a number, a search that starts with a wildcard, or a query that reads so many rows that a full scan is cheaper." },
      { q: "What is the difference between EXPLAIN PLAN and DISPLAY_CURSOR?", a: "EXPLAIN PLAN shows what the optimizer would choose. DBMS_XPLAN.DISPLAY_CURSOR shows the plan that was really used, and with row statistics it also shows actual row counts." },
      { q: "When should I gather statistics again?", a: "After large data loads, and whenever the estimated rows in a plan are far from the actual rows." },
    ],
    sources: [
      { title: "Oracle: Generating and Displaying Execution Plans", url: "https://docs.oracle.com/en/database/oracle/oracle-database/23/tgsql/generating-and-displaying-execution-plans.html" },
      { title: "Oracle: Data type comparison rules", url: "https://docs.oracle.com/cd/B28359%5F01/server.111/b28286/sql_elements002.htm" },
      { title: "Oracle: Common causes for poorly performing SQL", url: "https://blogs.oracle.com/connect/post/a-higher-level-perspective-on-sql-tuning-part-4" },
    ],
    related: ["multi-tenant-architecture-healthcare-saas", "from-implementation-engineer-to-lead", "real-time-at-scale-socketio-redis-bullmq"],
    cover: { kind: "image" },
    body: optimizingOracleQueriesClinicalWorkflows,
  },
  {
    slug: "structuring-nestjs-nextjs-for-scale",
    title: "Structuring a NestJS + Next.js Project for Scale",
    metaTitle: "NestJS and Next.js Project Structure That Scales",
    metaDescription: "A folder structure for NestJS and Next.js in one repo: feature modules, shared Zod contracts, one error format and rules that a machine can enforce.",
    keywords: ["NestJS project structure", "Next.js monorepo", "shared types", "Zod contracts", "Turborepo"],
    category: "Backend",
    date: "Jul 2026",
    published: "2026-07",
    updated: "2026-12-23",
    excerpt: "How I organize modules, shared types, and APIs across a full-stack TypeScript codebase.",
    answer:
      "Put NestJS and Next.js in one repository with two apps and a few small packages. Group the API by feature, share Zod schemas through a contracts package so both sides validate the same shape, use one error format, and let the linter and the compiler enforce the boundaries.",
    faq: [
      { q: "Should NestJS and Next.js be in the same repository?", a: "For one product and one team, usually yes. Shared contracts stay in sync, and one pull request can change the API and the screen that uses it." },
      { q: "Do I need NestJS if I already use Next.js?", a: "Not always. Next.js server actions can be enough when your website is the only client. A separate NestJS API helps with mobile apps, partner APIs, long-running jobs and webhooks." },
      { q: "How do I share types between NestJS and Next.js?", a: "Create a contracts package with Zod schemas and export the inferred types. The API uses the schema to validate requests, and the forms use the same schema in the browser." },
    ],
    sources: [
      { title: "NestJS: Modules", url: "https://docs.nestjs.com/modules" },
      { title: "NestJS: Exception filters", url: "https://docs.nestjs.com/exception-filters" },
      { title: "Turborepo: Internal packages", url: "https://turborepo.dev/docs/core-concepts/internal-packages" },
    ],
    related: ["nextjs-16-4-cache-components", "real-time-at-scale-socketio-redis-bullmq", "multi-tenant-architecture-healthcare-saas"],
    cover: { kind: "image" },
    body: structuringNestjsNextjsForScale,
  },
  {
    slug: "from-implementation-engineer-to-lead",
    title: "From Implementation Engineer to Lead: What Changed",
    metaTitle: "From Implementation Engineer to Lead Engineer",
    metaDescription: "What hospital ERP rollouts teach you about software, what changes when you move into development and then lead, and five steps to make the same move.",
    keywords: ["implementation engineer", "lead software engineer", "engineering career", "tech lead", "ERP rollout"],
    category: "Career",
    date: "Jun 2026",
    published: "2026-06",
    updated: "2026-12-23",
    excerpt: "Lessons from moving from on-site ERP rollouts to leading engineering delivery.",
    answer:
      "Moving from implementation to lead engineer changes what you are responsible for. Implementation teaches you users and workflows, development adds technical depth, and as a lead you make sure a whole team delivers.",
    faq: [
      { q: "What does a software implementation engineer do?", a: "They make finished software work inside an organization: they configure it, move data, connect systems, train the staff and solve problems on site." },
      { q: "Can an implementation engineer become a software developer?", a: "Yes. Knowing the users and the failures is an advantage. Start with bugs you already understand, learn one stack properly and build one complete small product." },
      { q: "What is the main difference between a senior engineer and a lead?", a: "A senior engineer is judged by the quality of their own work. A lead is judged by whether the team delivers the right thing, reliably." },
    ],
    sources: [],
    related: ["shipping-faster-with-ai-assisted-workflows", "optimizing-oracle-queries-clinical-workflows", "multi-tenant-architecture-healthcare-saas"],
    cover: { kind: "image" },
    body: fromImplementationEngineerToLead,
  },
  {
    slug: "shipping-faster-with-ai-assisted-workflows",
    title: "Shipping Faster with AI-Assisted Workflows",
    metaTitle: "AI-Assisted Development: Ship Faster, Safely",
    metaDescription: "A workflow for coding with AI tools: what to hand over, what to keep, five steps that protect quality, and what the DORA and METR studies really show.",
    keywords: ["AI-assisted development", "Cursor", "Claude", "AI code review", "developer productivity"],
    category: "AI Engineering",
    date: "May 2026",
    published: "2026-05",
    updated: "2026-12-23",
    excerpt: "How I use Cursor, Claude and the OpenAI APIs at work: what I hand over, what I keep, and how I check the result.",
    answer:
      "AI-assisted development speeds you up when you give the tool work you can check quickly and keep the decisions that are hard to undo. Write the task with a clear definition of done, ask for a plan first, keep changes small, let the tool run your checks, and review the result like code from someone new.",
    faq: [
      { q: "Does AI really make developers more productive?", a: "Many developers say so: more than 80% in the 2025 DORA report. The same report links AI adoption to lower delivery stability, and controlled studies show mixed results, so good tests and small changes decide the outcome." },
      { q: "Which tasks should I not give to AI?", a: "Keep decisions that are expensive to reverse: the data model, tenant boundaries, permissions, payments and the final review." },
      { q: "Is it safe to paste company code into AI tools?", a: "Only if your employer and client allow it and the plan you use has suitable data rules. Never paste secrets or real customer data." },
    ],
    sources: [
      { title: "Google Cloud: Announcing the 2025 DORA Report", url: "https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" },
      { title: "METR: Uplift update, February 2026", url: "https://metr.org/blog/2026-02-24-uplift-update/" },
    ],
    related: ["harness-engineering-coding-agents", "eval-driven-development-ai-agents", "from-implementation-engineer-to-lead"],
    cover: { kind: "image" },
    body: shippingFasterWithAiAssistedWorkflows,
  },
];

export const POSTS: Post[] = DRAFTS.map(({ body, ...p }) => {
  const words = countWords([p.answer, body, ...p.faq.map((f) => `${f.q} ${f.a}`)].join(" "));
  // 200 words a minute, so the reading time always matches the text
  return { ...p, words, read: `${Math.max(1, Math.round(words / 200))} min`, content: parseArticle(body), projects: [...body.matchAll(/\]\(\/projects\/([\w-]+)/g)].map((m) => m[1]) };
});
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
/** posts that talk about a project */
export const postsAbout = (slug: string) => POSTS.filter((p) => p.projects.includes(slug));
/** the three posts picked for each article, newest ones as a fallback */
export const relatedPosts = (p: Post) =>
  [...p.related.map(getPost).filter((x): x is Post => !!x), ...POSTS.filter((x) => x.slug !== p.slug && !p.related.includes(x.slug))].slice(0, 3);
