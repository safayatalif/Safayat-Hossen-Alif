import type { IconName } from "@/components/icons";
import type { SceneKind } from "@/components/Scene";

export const SITE = {
  name: "Safayat Hossen Alif",
  role: "Software Engineer",
  email: "safayatalif2021@gmail.com",
  phone: "+880 1518 957121",
  phoneHref: "+8801518957121",
  location: "Nikunja-2, Dhaka-1229, Bangladesh",
  shortLocation: "Dhaka, Bangladesh",
  github: "https://github.com/safayatalif",
  linkedin: "https://www.linkedin.com/in/safayatalif2021/",
  bio: "Software Engineer in Dhaka, Bangladesh, building AI agents, custom software, multi-tenant SaaS and websites that search engines and AI assistants can read.",
};

/** desc: what the robot says about each page. The menus show the label alone. */
export const NAV = [
  { label: "Home", href: "/", desc: "Start here" },
  { label: "About", href: "/about", desc: "Who I am and how I work" },
  { label: "Experience", href: "/experience", desc: "Roles and what I shipped" },
  { label: "Services", href: "/services", desc: "What I can build for you" },
  { label: "Projects", href: "/projects", desc: "Live products I built" },
  { label: "Tech", href: "/tech", desc: "Languages, frameworks and tools" },
  { label: "Blog", href: "/blog", desc: "Notes on building software" },
  { label: "Contact", href: "/contact", desc: "Email, phone and a short form" },
];

export const SERVICES: { id: string; icon: IconName; title: string; desc: string }[] = [
  { id: "ai-agents", icon: "sparkles", title: "AI Agents & Automation", desc: "Agents that call your tools and finish multi-step tasks." },
  { id: "fullstack", icon: "code", title: "Full-Stack Web Apps", desc: "Next.js, NestJS & Laravel, from UI to database." },
  { id: "custom", icon: "building", title: "Custom Software & ERP", desc: "Hospital and business systems for the way you work." },
  { id: "design", icon: "layout", title: "UI/UX Design", desc: "Wireframes, prototypes and design systems." },
  { id: "technical-seo", icon: "search", title: "SEO & AI Search", desc: "Pages that Google can index and AI assistants can quote." },
  { id: "wordpress", icon: "globe", title: "WordPress to Custom", desc: "Replace a plugin-heavy site with custom code." },
  { id: "api", icon: "boxes", title: "APIs, Cloud & DevOps", desc: "Integrations, Docker and CI/CD to production." },
];

export const FOCUS: { scene: SceneKind; title: string; desc: string }[] = [
  { scene: "agent", title: "Agent development", desc: "Agents that plan, call tools, check their work and reply." },
  { scene: "assistant", title: "Personal agents", desc: "An assistant that handles calendar, mail and reminders." },
  { scene: "flow", title: "Work automation", desc: "Forms, sheets, CRM and Slack wired into one flow." },
  { scene: "inbox", title: "Chat automation", desc: "WhatsApp, Instagram and Messenger in one smart inbox." },
  { scene: "call", title: "Calling agents", desc: "Voice agents that answer, book and follow up." },
  { scene: "leads", title: "Lead handling", desc: "New leads scored and sent to the right person." },
  { scene: "solar", title: "Solar analytics", desc: "Quotes, energy data and dashboards for solar teams." },
  { scene: "hospital", title: "Hospital systems", desc: "ERP for OPD, IPD, pharmacy, lab and billing." },
];

/** group: the section of the Services page. fit: what the service suits. proof: projects on this site that show it. */
export const SERVICES_FULL: { id: string; group: "main" | "ai" | "seo" | "build"; scene: SceneKind; title: string; desc: string; fit: string; points: string[]; proof?: string[] }[] = [
  { id: "ai-agents", group: "main", scene: "agent", title: "AI Agent Development", desc: "Agents that work with your tools and data, handle multi-step tasks and check the result before they reply.", fit: "support answers, document checks and internal tasks with clear rules.", points: ["Tool calling & guardrails", "Evaluation harness", "OpenAI & Claude"], proof: ["formbridge", "giga-commerce"] },
  { id: "automation", group: "main", scene: "flow", title: "AI Automation & Workflows", desc: "Repetitive work that runs on its own and stops to ask a person when a decision is needed.", fit: "teams that copy the same data between forms, sheets, email and a CRM.", points: ["Forms to CRM and Slack", "Email & document flows", "Scheduled jobs"], proof: ["psw-energy", "get-project"] },
  { id: "voice", group: "ai", scene: "call", title: "Voice & Calling Agents", desc: "Phone agents that pick up, answer questions, book slots and pass hot calls to your team.", fit: "businesses that miss calls while the team is busy or closed.", points: ["Inbound & outbound", "Live transcripts", "Calendar booking"] },
  { id: "chat", group: "ai", scene: "inbox", title: "Chatbots & Chat Automation", desc: "WhatsApp, Instagram, Messenger and web chat answered from one inbox, day and night.", fit: "shops and services that answer the same questions every day.", points: ["Unified inbox", "Auto-replies", "Human hand-off"], proof: ["giga-commerce", "techno-care"] },
  { id: "leads", group: "ai", scene: "leads", title: "Lead Capture & CRM Automation", desc: "Leads captured from every channel, scored by AI and routed to the right person.", fit: "sales teams that lose leads between the form and the first call.", points: ["Lead scoring", "CRM sync", "Follow-up sequences"], proof: ["get-project", "perth-solar-warehouse"] },
  { id: "assistants", group: "ai", scene: "assistant", title: "Personal AI Assistants", desc: "A private assistant that keeps your calendar, inbox and to-dos moving.", fit: "founders and small teams whose day is spread over too many apps.", points: ["Calendar & mail", "Reminders", "Daily briefs"], proof: ["pengu"] },
  { id: "rag", group: "ai", scene: "docs", title: "Answers From Your Documents (RAG)", desc: "A chat or search box that answers from your own files and shows where each answer came from.", fit: "teams that keep asking each other where something is written down.", points: ["Document indexing", "Answers with sources", "Access by role"] },
  { id: "ai-ops", group: "ai", scene: "evals", title: "AI Evals & Upkeep", desc: "Tests, logs and alerts for an agent that is already running, so a model change doesn't quietly break it.", fit: "teams with an AI feature in production and no way to tell if it got worse.", points: ["Eval suites", "Run logs", "Model upgrades"], proof: ["formbridge"] },
  { id: "fullstack", group: "main", scene: "code", title: "Full-Stack Web Development", desc: "Web apps in TypeScript or Laravel, including the database, the API and the interface.", fit: "new products, customer portals and admin dashboards.", points: ["Next.js & React", "NestJS & Laravel", "PostgreSQL"], proof: ["giga-sourcing", "top-dentistry"] },
  { id: "custom", group: "main", scene: "erp", title: "Custom Software & ERP", desc: "Business and hospital systems that follow the steps your team already uses.", fit: "work that no ready-made tool fits without workarounds.", points: ["Hospital ERP / HIS", "Inventory & HR", "Reports"], proof: ["h360-hospital-erp", "giga-sourcing"] },
  { id: "saas", group: "main", scene: "saas", title: "Multi-Tenant SaaS", desc: "One codebase for many customers, each with separate data, users and branding.", fit: "one product sold to many businesses, each with its own users and data.", points: ["Tenant isolation", "Billing & plans", "Roles & access"], proof: ["giga-rental-system", "vectorwiz"] },
  { id: "design", group: "build", scene: "design", title: "UI/UX Design", desc: "Wireframes, finished screens and a design system your developers can build from.", fit: "products that work well but feel hard to use.", points: ["Wireframes", "Design systems", "Prototypes"], proof: ["guardian-life-insurance", "rizqara-restaurant"] },
  { id: "wordpress", group: "build", scene: "migrate", title: "WordPress to Custom Development", desc: "WordPress care and fixes, or a clean move to custom code without losing SEO.", fit: "sites slowed down by plugins, or ready to grow past WordPress.", points: ["Care & fixes", "Safe migration", "SEO kept"], proof: ["wp-ministry"] },
  { id: "scraping", group: "build", scene: "browser", title: "Web Scraping & Site Automation", desc: "Bots that log in, click through sites, collect data and fill forms for you.", fit: "research, price checks and forms that someone fills in by hand today.", points: ["Playwright bots", "Data extraction", "Form filling"] },
  { id: "solar", group: "build", scene: "solar", title: "Solar & Energy Software", desc: "Quote tools, client portals and energy dashboards for solar businesses.", fit: "installers who want quotes, documents and customers in one place.", points: ["Quote calculators", "Client portals", "Energy charts"], proof: ["psw-energy", "perth-solar-warehouse"] },
  { id: "hospital", group: "main", scene: "hospital", title: "Healthcare Systems", desc: "Clinical and billing software. The hospital ERP I worked on runs in five hospitals.", fit: "hospitals and clinics that still move between paper and separate tools.", points: ["OPD / IPD / LIS", "Pharmacy & billing", "EMR"], proof: ["h360-hospital-erp", "divine-mercy-hospital"] },
  { id: "api", group: "build", scene: "api", title: "API & Integrations", desc: "APIs that connect your apps, payments and data.", fit: "systems that should share data without anyone exporting a file.", points: ["REST APIs", "Stripe & PayPal", "Webhooks"], proof: ["divine-mercy-hospital", "psw-energy"] },
  { id: "devops", group: "build", scene: "deploy", title: "DevOps & Cloud", desc: "Docker builds, automated releases and monitoring.", fit: "teams whose releases are manual, slow or stressful.", points: ["Docker & Dokploy", "CI/CD", "Monitoring"], proof: ["perth-solar-warehouse", "giga-rental-system"] },
  { id: "ecommerce", group: "build", scene: "shop", title: "E-commerce & Payments", desc: "Online stores and checkouts, with product catalogs that AI assistants can read.", fit: "stores that need a faster checkout or a catalog AI assistants can read.", points: ["Shopify & WooCommerce", "Checkout", "Payments"], proof: ["giga-commerce", "rizqara-shop"] },
  { id: "mvp", group: "build", scene: "mvp", title: "MVP Development", desc: "A first version with only the features your early customers need, built in short releases you can try.", fit: "founders who want to test an idea before paying for the full product.", points: ["Scope cut to the core", "Working releases", "Room to grow"], proof: ["giga-rental-system", "get-project"] },
  { id: "app-rescue", group: "build", scene: "rescue", title: "AI-Built App Review & Fixes", desc: "I read the code an AI builder wrote, list what would fail in production, then fix it.", fit: "apps made in an AI builder that now need real users, payments or private data.", points: ["Security & access rules", "Database & errors", "Tests & deploys"] },
  { id: "modernize", group: "build", scene: "modernize", title: "Legacy Modernization", desc: "An old system replaced one part at a time, while people keep working in it.", fit: "software that still runs the business but is slow or risky to change.", points: ["Step-by-step rewrite", "Data migration", "No long freeze"], proof: ["perth-solar-warehouse"] },
  { id: "technical-seo", group: "seo", scene: "audit", title: "Technical SEO", desc: "I find what stops Google from crawling and indexing your pages, then fix it in the code.", fit: "sites with pages missing from Google, slow templates or Search Console errors.", points: ["Crawling & indexing", "Speed & Core Web Vitals", "Redirects & sitemaps"], proof: ["wp-ministry", "perth-solar-warehouse"] },
  { id: "on-page-seo", group: "seo", scene: "serp", title: "On-Page SEO & Content Structure", desc: "Titles, descriptions, headings and internal links that match what people type into search.", fit: "good pages that rank for nothing because search engines can't tell what they answer.", points: ["Titles & descriptions", "Headings & links", "Structured data"], proof: ["wp-ministry", "gigaverse"] },
  { id: "ai-search", group: "seo", scene: "answer", title: "AI Search: GEO & AEO", desc: "Pages written and marked up so ChatGPT, Gemini and Google's AI answers can read and quote them.", fit: "businesses whose buyers now ask an assistant before they open a search page.", points: ["Answer-first pages", "Schema & llms.txt", "Citation checks"], proof: ["giga-commerce"] },
  { id: "local-seo", group: "seo", scene: "places", title: "Local & Programmatic SEO", desc: "Pages for every area, service or category you cover, built from your data and not copied by hand.", fit: "businesses that serve many towns, and directories with many listings.", points: ["Service-area pages", "Directory pages", "Local schema"], proof: ["giga-rental-system", "top-dentistry"] },
];

/** Shown in full on the Services page: the work with the most live projects behind it. */
export const MAIN_SERVICES = SERVICES_FULL.filter((s) => s.group === "main");
/** The other services, one list per group. */
export const SERVICE_GROUPS: { id: string; group: "seo" | "ai" | "build"; eyebrow: string; title: string }[] = [
  { id: "seo", group: "seo", eyebrow: "SEO", title: "Get found on Google and in AI answers" },
  { id: "more-ai", group: "ai", eyebrow: "AI", title: "More AI work" },
  { id: "more-builds", group: "build", eyebrow: "Software", title: "More I can build" },
];

/** Questions on the Services page. Answers use only facts shown elsewhere on this site. */
export const SERVICE_FAQ: { q: string; a: string }[] = [
  { q: "What kind of projects do you take on?", a: "AI agents and automation, SaaS products, customer portals, business and hospital software, websites and the SEO behind them. I can build a new product from the first idea to production, or work on one part of an existing system." },
  { q: "How does a project run?", a: "In five steps: discover, architect, build, test and deploy. We agree on goals and scope first, then data models and APIs. After that I build in small releases, so you can see the product while it grows." },
  { q: "Do you work with clients outside Bangladesh?", a: "Yes. I am based in Dhaka and work worldwide. Products I have worked on serve customers in Australia, the United States and the United Kingdom." },
  { q: "Can you move my WordPress site to custom code without losing SEO?", a: "Keeping your search rankings is part of the plan: pages keep their address or get a redirect, and titles, descriptions and structured data move with the content. If WordPress still fits, I can also maintain and fix it." },
  { q: "Do you guarantee a ranking on Google or in AI answers?", a: "No, because nobody controls those results. I agree on the work with you first, such as fixing indexing errors, speed, page structure and structured data. Then we follow the numbers in your own Search Console." },
  { q: "What should I send you to get started?", a: "A few lines are enough: what you want to build, who will use it, what exists today and when you need it. Links and screenshots help. You will find the form on the Contact page." },
];

export const PROCESS: { icon: IconName; num: string; hash: string; type: string; title: string; desc: string; log: string }[] = [
  { icon: "search", num: "01", hash: "9f2c1a0", type: "feat", title: "Discover", desc: "Goals, users & requirements.", log: "requirements mapped, scope agreed" },
  { icon: "layout", num: "02", hash: "3b7e4d2", type: "feat", title: "Architect", desc: "Data models, APIs & structure.", log: "schema + API contracts ready" },
  { icon: "code", num: "03", hash: "c41a8f9", type: "feat", title: "Build", desc: "Small releases you can try.", log: "compiled, 0 type errors" },
  { icon: "check", num: "04", hash: "e8d05b3", type: "test", title: "Test", desc: "QA & DB optimization.", log: "tests passed, queries optimized" },
  { icon: "rocket", num: "05", hash: "71fa6c2", type: "ship", title: "Deploy", desc: "CI/CD to production & support.", log: "live in production, 200 OK" },
];

export const SKILLS: { icon: IconName; title: string; items: string[] }[] = [
  { icon: "code", title: "Languages", items: ["JavaScript", "TypeScript", "PHP", "SQL", "C", "C++", "Java", "Python"] },
  { icon: "monitor", title: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Redux", "Bootstrap", "jQuery"] },
  { icon: "server", title: "Backend", items: ["NestJS", "Node.js", "Express.js", "Laravel", "REST API", "Zod", "Redis", "BullMQ", "Socket.IO", "Prisma", "Drizzle"] },
  { icon: "database", title: "Databases", items: ["PostgreSQL", "Oracle", "MySQL", "MongoDB", "Supabase"] },
  { icon: "boxes", title: "DevOps & Tools", items: ["Git", "GitHub", "Docker", "Dokploy", "Vercel", "CI/CD", "Playwright", "Sentry", "Postman"] },
  { icon: "sparkles", title: "AI & Payments", items: ["Cursor", "Claude", "OpenAI APIs", "Agentic workflows", "Stripe", "PayPal"] },
];

/** Safayat's title at each Gigaverse company, as its own site writes it (Top Dentistry names no team, so that one comes from the studio's list). slug: the project on this site. */
export const VENTURES: { company: string; role: string; what: string; icon: IconName; slug: string }[] = [
  { company: "Gigaverse", role: "AI Product Engineer", what: "The venture studio behind all of these companies", icon: "rocket", slug: "gigaverse" },
  { company: "Gigabit", role: "AI Software Engineer", what: "Software and AI agents for clients", icon: "code", slug: "gigabit-agency" },
  { company: "GigaCommerce", role: "Storefront & Automation Engineer", what: "AI commerce for Shopify and Amazon stores", icon: "sparkles", slug: "giga-commerce" },
  { company: "VectorWiz", role: "Product Engineer, Vector Studio", what: "Hand-drawn vector files, sold online", icon: "layout", slug: "vectorwiz" },
  { company: "FormBridge", role: "Product Engineer", what: "US company formation with an AI back office", icon: "building", slug: "formbridge" },
  { company: "Giga Rental System", role: "Rental Product Engineer", what: "Booking software for party rental companies", icon: "boxes", slug: "giga-rental-system" },
  { company: "WP Ministry", role: "WordPress Engineer", what: "WordPress care, fixes and guides", icon: "globe", slug: "wp-ministry" },
  { company: "Top Dentistry", role: "Directory Product Engineer", what: "Dentist search and tools for practices", icon: "search", slug: "top-dentistry" },
];

export const EXPERIENCE = [
  {
    role: "Lead Software Engineer",
    steps: ["Software Engineer L2", "Lead Software Engineer"],
    company: "Gigabit",
    period: "Jan 2026 – Present",
    meta: "Dhaka, Bangladesh · Promoted from Software Engineer L2",
    points: [
      "Promoted from Software Engineer L2 to Lead. I run delivery for several products at the same time, from requirements to release.",
      "Built rental SaaS, a sourcing portal and company sites that are live today.",
      "Design multi-tenant architectures, secure APIs and fast PostgreSQL schemas.",
      "Mentor developers and review every pull request; run Docker, Dokploy and CI/CD releases.",
      "Use Cursor, Claude and the OpenAI APIs in daily development.",
      `Titles across the Gigaverse companies: ${VENTURES.map((v) => `${v.role} at ${v.company}`).join(", ")}.`,
    ],
    tags: ["Next.js 16", "NestJS", "Prisma", "PostgreSQL", "Stripe", "Redis", "Docker"],
  },
  {
    role: "Software Engineer",
    company: "Nextgen Innovation Ltd.",
    period: "Dec 2024 – Jan 2026",
    meta: "Dhaka, Bangladesh",
    points: [
      "Developed and enhanced a Hospital Information Management System (ERP) using Laravel and Oracle Database.",
      "Built web applications with JavaScript, React, Next.js, and Node.js.",
      "Fixed bugs and tuned database queries for production releases.",
      "Supported API integration with internal and third-party systems.",
    ],
    tags: ["Laravel", "Oracle", "React", "Next.js", "Node.js"],
  },
  {
    role: "Software Implementation Engineer",
    company: "Nextgen Innovation Ltd.",
    period: "Aug 2023 – Dec 2024",
    meta: "Dhaka, Bangladesh",
    points: [
      "Implemented and managed H360 ERP across five hospitals (DMHL, KPJ, Unico, Allied and CPH), covering OPD to HRMS.",
      "Led deployment, integration and end-user training.",
      "Built the ERP-integrated Divine Mercy Hospital website and the Guardian Life Insurance corporate website.",
    ],
    tags: ["H360 ERP", "React.js", "Next.js", "Training"],
  },
];

export const EDUCATION = [
  { title: "B.Sc. in CSE", when: "3rd Year · Ongoing", sub: "Southeast University · Tejgaon, Dhaka", score: "Current CGPA 3.60 / 4.00" },
  { title: "Diploma in CSE", when: "Jun 2019 – Nov 2023", sub: "Shariatpur Polytechnic Institute", score: "CGPA 3.75 / 4.00" },
];

export const CERTS = [
  { title: "CS Fundamentals with Phitron", when: "Sep 2025 – Present", sub: "Programming Hero · Batch 8", logo: "/certs/phitron.png", org: "Phitron" },
  { title: "Complete Web Development", when: "Jan – Jul 2023", sub: "Programming Hero · Batch 7", logo: "/certs/programming-hero.png", org: "Programming Hero" },
  { title: "Web Development & Design", when: "3 Months", sub: "Kaizen IT Ltd. · Industrial Attachment", logo: "/certs/kaizen-it.png", org: "Kaizen IT Ltd." },
  { title: "Mobile Game & App Development", when: "Feb – Jul 2022", sub: "ICT Division", logo: "/certs/ict-division.png", org: "ICT Division" },
];

export const THEMES: { id: string; label: string; icon: IconName }[] = [
  { id: "mint", label: "Mint", icon: "leaf" },
  { id: "sage", label: "Sage", icon: "mountain" },
  { id: "peach", label: "Peach", icon: "sun" },
  { id: "butter", label: "Butter", icon: "sparkles" },
  { id: "sky", label: "Sky", icon: "cloudTheme" },
];
