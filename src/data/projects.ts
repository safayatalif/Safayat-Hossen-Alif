export type Media = { kind: "image" | "video"; src?: string };

export type Org = "Gigabit" | "Nextgen" | "Personal";

export type Project = {
  slug: string;
  title: string;
  category: string; // filter group
  cat: string; // display subtitle
  excerpt: string;
  tags: string[];
  /** slugs from data/tech.ts */
  tech: string[];
  featured?: boolean;
  org: Org;
  /** organization / product owner shown on the card */
  owner: string;
  role: string;
  year: string;
  /** commits authored by Safayat (GitHub search, Dec 2026) */
  commits?: number;
  /** public repository or case-study repo */
  repo?: string;
  link?: string;
  cover: Media;
  info: { k: string; v: string }[];
  overview: string[];
  challenge?: string;
  features: string[];
  arch?: { layer: string; items: string[] }[];
  impact?: string;
  /** add real screenshots / videos here: { kind: "image", src: "/work/x.webp" } */
  gallery: Media[];
};

const GH = "https://github.com/safayatalif";

export const PROJECTS: Project[] = [
  // ───────────────────────── Gigabit
  {
    slug: "vectorwiz",
    title: "VectorWiz",
    category: "SaaS",
    cat: "Vector-conversion SaaS · Next.js · Stripe",
    excerpt:
      "A subscription SaaS where customers upload artwork and get hand-crafted vector files back — with credit packs, a designer workspace, an admin CMS and an append-only billing ledger.",
    tags: ["Next.js 16", "Prisma", "PostgreSQL", "Stripe"],
    tech: ["nextjs", "react", "typescript", "tailwind", "prisma", "postgresql", "stripe", "authjs", "resend", "vercel", "github"],
    featured: true,
    org: "Gigabit",
    owner: "Gigabit",
    role: "Lead engineer & top contributor",
    year: "2026",
    commits: 1294,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "B2B / B2C SaaS" },
      { k: "Role", v: "Lead engineer" },
      { k: "My commits", v: "1,294" },
      { k: "Billing", v: "Subscriptions + credits" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "VectorWiz is a manual vector-conversion service sold as a SaaS: a customer uploads a logo or artwork, a trained designer redraws it as a clean vector, and the customer downloads print-ready files. One Next.js codebase serves the marketing site, the customer dashboard, the designer workspace and the admin back office.",
      "I'm the top contributor on the product. I designed the order lifecycle, the credit and subscription billing model and the admin-managed marketing CMS, and I keep the test suite and release process healthy.",
    ],
    challenge:
      "Money and work have to stay in sync: a customer can pay by subscription, by credit pack or per order, designers pick jobs in parallel, and revisions can bounce back. Credits must never be double-spent and an order must never be lost between people.",
    features: [
      "Order pipeline from upload to delivery with revision rounds and designer assignment",
      "Stripe Payment Element, subscriptions and one-off credit packs, with idempotent webhooks",
      "Append-only credit ledger guarded by Postgres advisory locks",
      "Admin CMS for marketing pages with a rich-text editor",
      "Transactional email at every state change with React Email templates",
      "Error monitoring, scheduled jobs and 80+ automated tests in CI",
    ],
    arch: [
      { layer: "Surfaces", items: ["Marketing site", "Customer dashboard", "Designer workspace", "Admin"] },
      { layer: "App", items: ["Next.js 16 App Router", "Server actions", "Auth.js v5"] },
      { layer: "Data", items: ["PostgreSQL + Prisma", "Credit ledger", "Object storage"] },
      { layer: "Services", items: ["Stripe", "Resend", "Cron jobs", "Error monitoring"] },
    ],
    impact: "A single platform runs sales, payments, production and support for the service, with billing math that can be audited line by line.",
    gallery: [],
  },
  {
    slug: "psw-energy-client-portal",
    title: "PSW Energy Client Portal",
    category: "Platforms & Portals",
    cat: "Solar customer portal · React · Express · BullMQ",
    excerpt:
      "The customer and staff portal for an Australian solar installer: project tracking, documents, tickets and live updates, synced with the company's CRM and file storage.",
    tags: ["React", "Express", "Drizzle", "BullMQ"],
    tech: ["react", "typescript", "express", "nodejs", "drizzle", "postgresql", "bullmq", "redis", "socketio", "docker", "github"],
    featured: true,
    org: "Gigabit",
    owner: "McKercher Corporation · PSW Energy",
    role: "Technical lead",
    year: "2025 — 2026",
    commits: 1208,
    repo: `${GH}/psw-energy-client-portal`,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Client portal" },
      { k: "Role", v: "Technical lead" },
      { k: "My commits", v: "1,200+ (V1 + V2)" },
      { k: "Integrations", v: "CRM · Google Drive" },
      { k: "Year", v: "2025 — 2026" },
    ],
    overview: [
      "Perth Solar Warehouse and PSW Energy install solar and battery systems across Western Australia. The client portal gives every customer one place to follow their installation, see documents, raise tickets and talk to the team, while staff manage the same jobs from an internal workspace.",
      "I led the portal through two major versions — a React + Vite frontend and an Express API — and built the background sync that keeps it in line with the company's CRM boards and shared drives.",
    ],
    challenge:
      "The source of truth for each job lived in an external CRM and a shared drive. The portal had to mirror both reliably, survive rate limits and outages, and still feel instant to the customer.",
    features: [
      "Customer timeline for each installation, with documents and status",
      "Ticketing and messaging between customers and staff with live updates",
      "Queue-based sync workers for the CRM and Google Drive with retries",
      "JWT auth in httpOnly cookies with role-based access",
      "Typed Drizzle schema with migrations, Dockerised deployment",
    ],
    arch: [
      { layer: "Frontend", items: ["React 18 + Vite", "TanStack Query", "WebSockets"] },
      { layer: "API", items: ["Express", "JWT httpOnly", "Role guards"] },
      { layer: "Jobs", items: ["BullMQ workers", "Redis", "CRM sync", "Drive sync"] },
      { layer: "Data", items: ["PostgreSQL", "Drizzle ORM"] },
    ],
    impact: "Customers follow their installation without phoning the office, and staff work from one synced view of every job.",
    gallery: [],
  },
  {
    slug: "formbridge",
    title: "FormBridge",
    category: "SaaS",
    cat: "AI-operated back office · Next.js · Agents",
    excerpt:
      "A product that forms a US company for a founder and then runs its back office through auditable AI agents — compliance, bookkeeping and filings in one place.",
    tags: ["Next.js 16", "AI agents", "PostgreSQL", "Stripe"],
    tech: ["nextjs", "typescript", "prisma", "postgresql", "stripe", "authjs", "resend", "ai-workflows", "github"],
    org: "Gigabit",
    owner: "Gigaverse",
    role: "Core engineer",
    year: "2026",
    commits: 236,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "AI SaaS" },
      { k: "Role", v: "Core engineer" },
      { k: "My commits", v: "236" },
      { k: "Delivery", v: "8 release waves" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "FormBridge helps founders form a US company and then keeps the company in good standing. AI agents prepare the recurring work, and every action they take is recorded so a human can review it.",
      "I'm the second-largest contributor. I worked across the onboarding flow, payments, background jobs and the agent workflows, shipped in eight planned waves.",
    ],
    features: [
      "Company formation onboarding with payments",
      "AI agents with a full audit trail of every step",
      "Background job queue on Postgres for long-running work",
      "Bank data connection for bookkeeping",
      "Transactional email and role-based dashboards",
    ],
    arch: [
      { layer: "App", items: ["Next.js 16", "Auth.js v5"] },
      { layer: "Agents", items: ["LLM workflows", "Audit log", "Recorded evals"] },
      { layer: "Data & jobs", items: ["PostgreSQL + Prisma", "pg-boss queue"] },
      { layer: "Services", items: ["Stripe", "Resend", "Banking API"] },
    ],
    gallery: [],
  },
  {
    slug: "giga-rental-system",
    title: "Giga Rental System",
    category: "SaaS",
    cat: "Multi-tenant rental SaaS · NestJS · Next.js",
    excerpt:
      "A multi-tenant SaaS for equipment rental businesses: catalog, inventory, quotes, reservations, invoicing, payments and CRM, with pooled or isolated tenants.",
    tags: ["NestJS 11", "Next.js 16", "Prisma", "Elasticsearch"],
    tech: ["nestjs", "nextjs", "typescript", "prisma", "postgresql", "redis", "bullmq", "socketio", "elasticsearch", "docker", "turborepo", "stripe"],
    featured: true,
    org: "Gigabit",
    owner: "Gigabit",
    role: "Technical lead",
    year: "2026",
    commits: 141,
    repo: `${GH}/giga-rental-system`,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Multi-tenant SaaS" },
      { k: "Role", v: "Technical lead" },
      { k: "Tenancy", v: "Pooled + isolated" },
      { k: "Plans", v: "4 tiers" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "Giga Rental System (GRS) is a SaaS for companies that rent out equipment. Each business gets its own storefront and back office: products and bundles, stock across locations, quotes, reservations, delivery, invoicing and a CRM.",
      "I lead the architecture: a Turborepo monorepo with a NestJS 11 API and Next.js 16 apps, tenant-aware from the database up.",
    ],
    challenge:
      "Smaller tenants share infrastructure to keep costs down, while enterprise tenants need full isolation. Both must run the same code, and availability must stay correct when two people book the same item.",
    features: [
      "Tenant resolution from trusted context, with pooled and isolated database modes",
      "Catalog, inventory, quotes, reservations and invoicing modules",
      "Availability search with Elasticsearch",
      "Live updates over Socket.IO and background work in BullMQ",
      "Stripe payments and plan tiers from Starter to Enterprise",
    ],
    arch: [
      { layer: "Apps", items: ["Storefront", "Back office", "Admin"] },
      { layer: "API", items: ["NestJS 11 modules", "JWT + RBAC", "Tenant guard"] },
      { layer: "Realtime & jobs", items: ["Socket.IO", "BullMQ", "Redis"] },
      { layer: "Data", items: ["PostgreSQL + Prisma", "Elasticsearch"] },
    ],
    gallery: [],
  },
  {
    slug: "dental-practice-platform",
    title: "Top Dentistry Platform",
    category: "Platforms & Portals",
    cat: "Practice operations · Next.js · Drizzle",
    excerpt:
      "An operating platform for a dental practice: a unified social inbox, patient communication and staff workflows in one monorepo with a background worker.",
    tags: ["Next.js 16", "Drizzle", "PostgreSQL", "Worker"],
    tech: ["nextjs", "typescript", "drizzle", "postgresql", "docker", "github"],
    org: "Gigabit",
    owner: "Gigaverse",
    role: "Core engineer",
    year: "2026",
    commits: 165,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Operations platform" },
      { k: "Role", v: "Core engineer" },
      { k: "My commits", v: "165" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "A platform that runs the day-to-day of a dental practice. Messages from every social channel land in one inbox, and staff handle patient communication and internal tasks from the same place.",
      "It's a monorepo with a Next.js web app and a separate worker for background jobs, sharing one typed Drizzle schema.",
    ],
    features: [
      "Unified multi-channel inbox for the practice",
      "Multi-tenant data model ready for more practices",
      "Background worker for syncing and scheduled work",
      "Typed schema shared between web app and worker",
    ],
    gallery: [],
  },
  {
    slug: "perth-solar-warehouse-website",
    title: "Perth Solar Warehouse Website",
    category: "Websites",
    cat: "Marketing site rebuild · Next.js · Supabase",
    excerpt:
      "A full rebuild of a solar retailer's website with an admin-managed CMS, lead capture, SEO and answer-engine optimization, image storage and CI.",
    tags: ["Next.js 16", "Supabase", "SEO", "CI"],
    tech: ["nextjs", "typescript", "supabase", "postgresql", "tailwind", "resend", "vercel", "github"],
    org: "Gigabit",
    owner: "McKercher Corporation · Perth Solar Warehouse",
    role: "Lead engineer",
    year: "2026",
    commits: 218,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Marketing website" },
      { k: "Role", v: "Lead engineer" },
      { k: "My commits", v: "218" },
      { k: "Focus", v: "SEO · CMS" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "Perth Solar Warehouse sells solar, batteries and EV chargers in Western Australia. I led the rebuild of the public website so the marketing team can edit every page themselves and leads arrive straight into the business.",
    ],
    features: [
      "Admin CMS with schema-validated content for every page",
      "Lead forms with email notifications",
      "SEO and answer-engine optimization, structured data and fast pages",
      "Supabase Postgres, auth and row-level security; object storage for images",
      "Continuous integration and preview deployments",
    ],
    gallery: [],
  },
  {
    slug: "house-of-fire",
    title: "House of Fire",
    category: "Platforms & Portals",
    cat: "Venue membership PWA · Turborepo · Supabase",
    excerpt:
      "A mobile PWA and admin for a members' venue: memberships, payments and signed QR door check-in, built as a Turborepo monorepo.",
    tags: ["Next.js 16", "Supabase", "Stripe", "PWA"],
    tech: ["nextjs", "typescript", "supabase", "postgresql", "stripe", "turborepo", "tailwind", "vercel"],
    org: "Gigabit",
    owner: "Gigabit client",
    role: "Technical lead",
    year: "2026",
    commits: 81,
    repo: `${GH}/house-of-fire`,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Mobile PWA + admin" },
      { k: "Role", v: "Technical lead" },
      { k: "Check-in", v: "Signed QR" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "House of Fire is a members' venue. Members sign up and pay in a mobile-first PWA, then use a signed QR code at the door; staff run memberships and events from an admin app.",
    ],
    features: [
      "Installable mobile PWA for members",
      "Stripe payments for memberships",
      "HMAC-signed QR codes checked at the door",
      "Shared UI and config packages across apps in a pnpm Turborepo",
      "Supabase auth, Postgres and row-level security",
    ],
    gallery: [],
  },
  {
    slug: "ncpho-healthcare-platform",
    title: "NCPHO Healthcare Platform",
    category: "Platforms & Portals",
    cat: "Civic health platform · Next.js · Supabase",
    excerpt:
      "A public health platform with a complaints portal, role-based dashboards for admins, journalists and providers, donations and a media sub-site.",
    tags: ["Next.js 16", "Supabase", "Stripe", "PayPal"],
    tech: ["nextjs", "react", "typescript", "supabase", "postgresql", "stripe", "vercel"],
    org: "Gigabit",
    owner: "Gigabit client",
    role: "Software engineer",
    year: "2026",
    repo: `${GH}/ncpho-healthcare-platform`,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Civic platform" },
      { k: "Role", v: "Software engineer" },
      { k: "Payments", v: "Stripe · PayPal" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "A healthcare accountability platform where the public can file complaints and follow them, and where admins, journalists and providers each work from their own dashboard.",
    ],
    features: [
      "Public complaints portal with tracking",
      "Role-based dashboards for admins, journalists and providers",
      "Row-level security on every table",
      "Stripe and PayPal donations",
      "A media sub-site sharing the same platform",
    ],
    gallery: [],
  },
  {
    slug: "sign-company-ops-platform",
    title: "Sign Company Operations Platform",
    category: "Platforms & Portals",
    cat: "Office app + field PWA + client portal · Next.js",
    excerpt:
      "An operations platform for a US sign and graphics company: office app, field crew PWA and a client portal with e-signatures and payments.",
    tags: ["Next.js 16", "Drizzle", "BullMQ", "AI"],
    tech: ["nextjs", "typescript", "drizzle", "postgresql", "redis", "bullmq", "authjs", "stripe", "ai-workflows", "docker", "dokploy"],
    org: "Gigabit",
    owner: "Gigabit client",
    role: "Core engineer",
    year: "2026",
    commits: 89,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Operations platform" },
      { k: "Role", v: "Core engineer" },
      { k: "Surfaces", v: "3 apps" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "One system for a sign company's whole job: sales and scheduling in the office, crews in the field on a phone, and clients approving and paying online.",
    ],
    features: [
      "Office app for quotes, jobs and scheduling",
      "Field PWA for crews, with photo capture and voice notes turned into tasks by AI",
      "Client portal with e-signatures and Stripe payments",
      "Background jobs on Redis and BullMQ",
      "Self-hosted deployment on Docker",
    ],
    gallery: [],
  },
  {
    slug: "quest-booking-engine",
    title: "Quest Booking Engine",
    category: "SaaS",
    cat: "Weather-aware booking · Next.js · Supabase",
    excerpt:
      "A booking engine for adventure operators that never oversells a slot and checks the wind forecast before a flight is confirmed.",
    tags: ["Next.js", "Supabase", "Stripe", "Concurrency"],
    tech: ["nextjs", "typescript", "supabase", "postgresql", "sql", "stripe", "resend"],
    org: "Gigabit",
    owner: "NovaSapien Labs",
    role: "Core engineer",
    year: "2026",
    commits: 45,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Booking SaaS" },
      { k: "Role", v: "Core engineer" },
      { k: "First operator", v: "Paragliding" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "A booking engine built first for a paragliding operator. Customers pick a slot and pay; the engine holds capacity safely and uses a weather forecast to flag flights that may not go ahead.",
    ],
    features: [
      "Capacity holds with SELECT … FOR UPDATE so slots are never oversold",
      "Wind-forecast checks before confirmation",
      "Stripe checkout and email confirmations",
    ],
    gallery: [],
  },
  {
    slug: "call-center-management",
    title: "Call Center Management",
    category: "Platforms & Portals",
    cat: "Operations platform · Next.js · Express · MySQL",
    excerpt:
      "A call center platform with five role levels — Admin, Manager, Team Lead, Agent and Trainee — for calls, teams, training and performance.",
    tags: ["Next.js", "Express", "MySQL", "RBAC"],
    tech: ["nextjs", "react", "express", "nodejs", "mysql", "rest-api"],
    org: "Gigabit",
    owner: "Gigabit client",
    role: "Technical lead",
    year: "2026",
    repo: `${GH}/call-center-management`,
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Internal platform" },
      { k: "Role", v: "Technical lead" },
      { k: "Roles", v: "5 levels" },
      { k: "Year", v: "2026" },
    ],
    overview: [
      "An internal platform for running a call center: managers organise teams, agents log calls, trainees work through training, and everyone sees the numbers that matter to their role.",
    ],
    features: [
      "Five-level role-based access control",
      "Team, call and training management",
      "Performance dashboards per role",
      "JWT auth with hashed passwords",
    ],
    gallery: [],
  },
  // ───────────────────────── Nextgen Innovation
  {
    slug: "h360-hospital-erp",
    title: "H360 — Hospital ERP",
    category: "ERP / HIS",
    cat: "Enterprise HIS / ERP · Laravel · Oracle",
    excerpt:
      "A scalable Hospital ERP digitizing operations across 11 modules — OPD to HRMS. Optimized Oracle queries for clinical & billing, deployed across five hospitals.",
    tags: ["Laravel", "Oracle", "jQuery", "REST"],
    tech: ["laravel", "php", "oracle", "sql", "javascript", "rest-api"],
    featured: true,
    org: "Nextgen",
    owner: "Nextgen Innovation Ltd.",
    role: "Software engineer & implementation",
    year: "2023 — 2026",
    repo: `${GH}/h360-hospital-erp`,
    link: "https://development.nextgenitltd.com/login",
    cover: { kind: "video" },
    info: [
      { k: "Type", v: "Hospital ERP" },
      { k: "Modules", v: "11 integrated" },
      { k: "Deployments", v: "5 hospitals" },
      { k: "Database", v: "Oracle" },
      { k: "Year", v: "2023 — 2026" },
    ],
    overview: [
      "H360 is a full hospital information and resource planning system built to replace fragmented paper and point tools with a single, connected platform. I contributed across the backend and implementation — building features in Laravel, optimizing Oracle queries for heavy clinical and billing workloads, and designing interactive front-end interfaces with jQuery.",
      "Because I also implemented the system on-site across multiple hospitals, the engineering was always informed by how real staff — front desk, pharmacy, lab, accounts — actually use it day to day.",
    ],
    challenge:
      "Hospitals need many departments to share one source of truth in real time: a patient registered at OPD must flow seamlessly into billing, pharmacy, lab, and records. The system had to stay fast and reliable on large Oracle datasets while remaining understandable to non-technical staff.",
    features: [
      "Backend modules in Laravel across clinical and financial workflows",
      "Optimized Oracle queries for billing and clinical reporting",
      "Interactive, data-dense front-end interfaces with jQuery",
      "RESTful APIs connecting modules and external systems",
      "On-site deployment, integration & end-user training",
    ],
    arch: [
      { layer: "Clinical", items: ["OPD", "IPD", "EMR", "LIS", "RIS"] },
      { layer: "Operations", items: ["Pharmacy", "Inventory", "SCM"] },
      { layer: "Finance & people", items: ["Billing", "Accounts", "HRMS"] },
      { layer: "Platform", items: ["Laravel", "Oracle", "REST APIs"] },
    ],
    impact:
      "H360 now runs across five hospitals — DMHL, KPJ, Unico, Allied, and CPH — covering OPD, IPD, Pharmacy, LIS, RIS, EMR, Billing, Inventory, SCM, Accounts, and HRMS, giving each site a single connected system for daily operations.",
    gallery: [],
  },
  {
    slug: "divine-mercy-hospital",
    title: "Divine Mercy Hospital",
    category: "Websites",
    cat: "ERP-Integrated Website · Next.js",
    excerpt:
      "Official hospital website integrated with ERP modules for online appointments, payments, and real-time data synchronization.",
    tags: ["Next.js", "Node.js", "ERP Sync"],
    tech: ["nextjs", "react", "nodejs", "rest-api"],
    org: "Nextgen",
    owner: "Nextgen Innovation Ltd.",
    role: "Frontend & integration",
    year: "2024",
    link: "https://divinemercyhospital.com/",
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Hospital Website" },
      { k: "Integration", v: "H360 ERP" },
      { k: "Stack", v: "Next.js · Node" },
      { k: "Year", v: "2024" },
    ],
    overview: [
      "The official website for Divine Mercy Hospital Ltd., built to connect directly with the hospital's ERP so patients can act on live data rather than static pages.",
      "It enables online appointments, payments, and real-time synchronization between the public site and internal systems.",
    ],
    features: [
      "ERP-integrated online appointments",
      "Online payments",
      "Real-time data synchronization with hospital systems",
      "Clean, responsive marketing & patient UX",
    ],
    impact: "Gave the hospital a modern public presence wired directly into its operational ERP.",
    gallery: [],
  },
  {
    slug: "guardian-life-insurance",
    title: "Guardian Life Insurance",
    category: "Websites",
    cat: "Corporate Website · Next.js",
    excerpt:
      "Developed and deployed the corporate website — a clean, responsive, high-performance marketing site with strong UI/UX.",
    tags: ["React", "Next.js", "Responsive"],
    tech: ["nextjs", "react"],
    org: "Nextgen",
    owner: "Nextgen Innovation Ltd.",
    role: "Frontend developer",
    year: "2024",
    link: "https://www.guardianlife.com.bd/",
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Corporate Website" },
      { k: "Stack", v: "React · Next.js" },
      { k: "Focus", v: "UI/UX · Performance" },
      { k: "Year", v: "2024" },
    ],
    overview: [
      "The corporate website for Guardian Life Insurance Limited — developed and deployed with a focus on clean design, responsiveness, and strong performance.",
    ],
    features: [
      "Responsive, high-performance marketing site",
      "Clean UI/UX aligned to the corporate brand",
      "Built and deployed with React & Next.js",
    ],
    impact: "Delivered a polished, fast corporate presence for a major insurance brand.",
    gallery: [],
  },
  // ───────────────────────── Personal / open source
  {
    slug: "bikebid-realtime-auction",
    title: "BikeBid — Real-time Auction",
    category: "Open Source",
    cat: "Real-time auctions · Socket.IO · Redis",
    excerpt:
      "A real-time bike auction platform with anti-sniping, idempotent bids, row-level locking and scheduled auction state changes.",
    tags: ["Node.js", "PostgreSQL", "Redis", "Socket.IO"],
    tech: ["nodejs", "express", "postgresql", "prisma", "redis", "socketio", "react", "redux", "tailwind", "javascript"],
    featured: true,
    org: "Personal",
    owner: "Open source",
    role: "Sole developer",
    year: "2025",
    repo: `${GH}/Real-Time-Bike-Auction-System-Backend`,
    link: "https://real-time-bike-auction-system-front.vercel.app",
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Real-time web app" },
      { k: "Role", v: "Sole developer" },
      { k: "Realtime", v: "Socket.IO + Redis" },
      { k: "Year", v: "2025" },
    ],
    overview: [
      "BikeBid is my deep-dive into real-time systems: live auctions where many people bid on the same bike in the last seconds, and the server has to stay correct.",
    ],
    challenge: "Two bids can arrive in the same millisecond, and a bid in the final second should not let someone snipe the auction.",
    features: [
      "Anti-sniping: late bids extend the auction",
      "Idempotent bid submission and row-level locking in PostgreSQL",
      "Scheduled auction state transitions",
      "Socket.IO with a Redis adapter for horizontal scaling",
      "React 18 + Redux Toolkit frontend",
    ],
    arch: [
      { layer: "Client", items: ["React 18 + Vite", "Redux Toolkit", "Socket.IO client"] },
      { layer: "Server", items: ["Express", "JWT", "Cron jobs"] },
      { layer: "Realtime", items: ["Socket.IO", "Redis adapter"] },
      { layer: "Data", items: ["PostgreSQL", "Prisma", "Row locks"] },
    ],
    gallery: [],
  },
  {
    slug: "smartlms",
    title: "SmartLMS",
    category: "Open Source",
    cat: "Digital library · Next.js · Stripe",
    excerpt:
      "A digital library for Southeast University with an in-app PDF reader, membership tiers, Stripe checkout and English / Bangla support.",
    tags: ["Next.js", "Neon Postgres", "Stripe", "i18n"],
    tech: ["nextjs", "react", "typescript", "postgresql", "stripe", "vercel"],
    org: "Personal",
    owner: "Open source",
    role: "Sole developer",
    year: "2025",
    repo: `${GH}/SmartLMS`,
    link: "https://smart-lms-tawny.vercel.app",
    cover: { kind: "image" },
    info: [
      { k: "Type", v: "Library platform" },
      { k: "Role", v: "Sole developer" },
      { k: "Languages", v: "English · Bangla" },
      { k: "Year", v: "2025" },
    ],
    overview: [
      "SmartLMS gives a university library a modern front door: students browse and read books online, and premium tiers unlock more titles.",
    ],
    features: [
      "In-app PDF reader backed by cloud storage",
      "Basic, Prime and Elite membership tiers via Stripe Checkout",
      "English and Bangla interface",
      "Serverless Postgres",
    ],
    gallery: [],
  },
  {
    slug: "medicare-point",
    title: "Medicare Point",
    category: "Open Source",
    cat: "Online Medicine Booking · React · Node",
    excerpt:
      "A top-ranked Endgame team project: medicine booking, prescription upload, lab tests, SSL Commerz payments, Firebase auth & real-time order updates.",
    tags: ["React", "Node.js", "MongoDB", "Firebase"],
    tech: ["react", "redux", "nodejs", "express", "mongodb", "javascript"],
    org: "Personal",
    owner: "Programming Hero · Endgame",
    role: "Team lead",
    year: "2023",
    repo: `${GH}/medicare-point`,
    link: "https://medicare-point-1bbbf.web.app/",
    cover: { kind: "video" },
    info: [
      { k: "Type", v: "Health SaaS" },
      { k: "Role", v: "Team Lead" },
      { k: "Program", v: "PH Endgame" },
      { k: "Payments", v: "SSL Commerz" },
      { k: "Year", v: "2023" },
    ],
    overview: [
      "Medicare Point is an online medicine booking and health-suggestion platform built with a small team under Programming Hero's Endgame Program, where it ranked among the top projects.",
      "It brings prescription upload, lab-test booking, and home sample collection together with payments, authentication, and real-time order tracking in a clean consumer experience.",
    ],
    challenge:
      "Consumer health apps have to feel effortless while handling sensitive flows — prescriptions, payments, and order state — reliably and in real time.",
    features: [
      "Medicine booking with prescription upload",
      "Lab-test booking & home sample collection",
      "SSL Commerz payment integration",
      "Firebase authentication",
      "Real-time order updates with email notifications",
    ],
    impact:
      "Delivered as a top-ranked team project, demonstrating end-to-end product delivery from auth and payments to real-time order tracking.",
    gallery: [],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const PROJECT_CATEGORIES = ["All", "SaaS", "Platforms & Portals", "ERP / HIS", "Websites", "Open Source"];
export const ORGS: { org: Org; title: string; text: string }[] = [
  { org: "Gigabit", title: "Gigabit", text: "Lead Software Engineer since Jan 2026. Products for Gigabit, the Gigaverse group and clients in Australia and the US." },
  { org: "Nextgen", title: "Nextgen Innovation Ltd.", text: "Implementation engineer, then software engineer (2023 — 2026). Hospital ERP and websites across Bangladesh." },
  { org: "Personal", title: "Personal & open source", text: "Side projects where I go deep on real-time systems, payments and product design." },
];
export const projectsByTech = (slug: string) => PROJECTS.filter((p) => p.tech.includes(slug));
