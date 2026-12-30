import type { IconName } from "@/components/icons";
import type { SceneKind } from "@/lib/stage3d/alts";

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
  /** the line under the name on the home page */
  intro: "I teach machines the boring work, so people can do the interesting part.",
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

/**
 * The services, group by group. A group opens with its main service.
 * was: earlier addresses of the group on the Services page, which still lead to it.
 */
export const SERVICE_GROUPS: { id: string; name: string; title: string; desc: string; was?: string[] }[] = [
  { id: "ai", name: "AI agents", title: "Agents that do the work and check it", desc: "They answer, look things up and finish tasks in the tools you already use.", was: ["main", "more-ai"] },
  { id: "workflows", name: "Automation", title: "Nobody types the same thing twice", desc: "Forms, leads, web pages and apps joined up, so the work moves on by itself." },
  { id: "systems", name: "Business systems", title: "One system for the whole business", desc: "ERP, hospital and solar software shaped around the way your team works." },
  { id: "software", name: "Custom software", title: "From the first version to a running product", desc: "New web apps and SaaS platforms, and old or half-finished ones put right.", was: ["more-builds"] },
  { id: "sites", name: "Stores and websites", title: "Shops and sites that are easy to use", desc: "Designed, built, or moved over from WordPress with your search results in mind." },
  { id: "seo", name: "Get found", title: "Found on Google and quoted by AI", desc: "Pages that search engines can index and AI assistants can read." },
];

/** group: its section on the Services page. scene: its 3D picture. proof: projects on this site that show it. */
export const SERVICES_FULL: { id: string; group: string; scene: SceneKind; title: string; desc: string; points: string[]; proof?: string[] }[] = [
  { id: "ai-agents", group: "ai", scene: "agent", title: "AI Agent Development", desc: "Agents that work with your tools and data, handle multi-step tasks and check the result before they reply.", points: ["Tool calling & guardrails", "Evaluation harness", "OpenAI & Claude"], proof: ["formbridge", "giga-commerce"] },
  { id: "voice", group: "ai", scene: "call", title: "Voice & Calling Agents", desc: "Phone agents that pick up, answer questions, book slots and pass hot calls to your team.", points: ["Inbound & outbound", "Live transcripts", "Calendar booking"] },
  { id: "chat", group: "ai", scene: "inbox", title: "Chatbots & Chat Automation", desc: "WhatsApp, Instagram, Messenger and web chat answered from one inbox, day and night.", points: ["Unified inbox", "Auto-replies", "Human hand-off"], proof: ["giga-commerce", "techno-care"] },
  { id: "rag", group: "ai", scene: "docs", title: "Answers From Your Documents (RAG)", desc: "A chat or search box that answers from your own files and shows where each answer came from.", points: ["Document indexing", "Answers with sources", "Access by role"] },
  { id: "assistants", group: "ai", scene: "assistant", title: "Personal AI Assistants", desc: "A private assistant that keeps your calendar, inbox and to-dos moving.", points: ["Calendar & mail", "Reminders", "Daily briefs"], proof: ["pengu"] },
  { id: "ai-ops", group: "ai", scene: "evals", title: "AI Evals & Upkeep", desc: "Tests, logs and alerts for an agent that is already running, so a model change doesn't quietly break it.", points: ["Eval suites", "Run logs", "Model upgrades"], proof: ["formbridge"] },
  { id: "automation", group: "workflows", scene: "flow", title: "AI Automation & Workflows", desc: "Repetitive work that runs on its own and stops to ask a person when a decision is needed.", points: ["Forms to CRM and Slack", "Email & document flows", "Scheduled jobs"], proof: ["psw-energy", "get-project"] },
  { id: "leads", group: "workflows", scene: "leads", title: "Lead Capture & CRM Automation", desc: "Leads captured from every channel, scored by AI and routed to the right person.", points: ["Lead scoring", "CRM sync", "Follow-up sequences"], proof: ["get-project", "perth-solar-warehouse"] },
  { id: "scraping", group: "workflows", scene: "browser", title: "Web Scraping & Site Automation", desc: "Bots that log in, click through sites, collect data and fill forms for you.", points: ["Playwright bots", "Data extraction", "Form filling"] },
  { id: "api", group: "workflows", scene: "api", title: "API & Integrations", desc: "APIs that connect your apps, payments and data.", points: ["REST APIs", "Stripe & PayPal", "Webhooks"], proof: ["divine-mercy-hospital", "psw-energy"] },
  { id: "custom", group: "systems", scene: "erp", title: "Custom Software & ERP", desc: "Business and hospital systems that follow the steps your team already uses.", points: ["Hospital ERP / HIS", "Inventory & HR", "Reports"], proof: ["h360-hospital-erp", "giga-sourcing"] },
  { id: "hospital", group: "systems", scene: "hospital", title: "Healthcare Systems", desc: "Hospital software, from requirements to staff training. I have worked on all the modules of a hospital ERP.", points: ["OPD / IPD / LIS", "Pharmacy & billing", "EMR"], proof: ["h360-hospital-erp", "divine-mercy-hospital"] },
  { id: "solar", group: "systems", scene: "solar", title: "Solar & Energy Software", desc: "Quote tools, client portals and energy dashboards for solar businesses.", points: ["Quote calculators", "Client portals", "Energy charts"], proof: ["psw-energy", "perth-solar-warehouse"] },
  { id: "fullstack", group: "software", scene: "code", title: "Full-Stack Web Development", desc: "Web apps in TypeScript or Laravel, including the database, the API and the interface.", points: ["Next.js & React", "NestJS & Laravel", "PostgreSQL"], proof: ["giga-sourcing", "top-dentistry"] },
  { id: "saas", group: "software", scene: "saas", title: "Multi-Tenant SaaS", desc: "One codebase for many customers, each with separate data, users and branding.", points: ["Tenant isolation", "Billing & plans", "Roles & access"], proof: ["giga-rental-system", "vectorwiz"] },
  { id: "mvp", group: "software", scene: "mvp", title: "MVP Development", desc: "A first version with only the features your early customers need, built in short releases you can try.", points: ["Scope cut to the core", "Working releases", "Room to grow"], proof: ["giga-rental-system", "get-project"] },
  { id: "app-rescue", group: "software", scene: "rescue", title: "AI-Built App Review & Fixes", desc: "I read the code an AI builder wrote, list what would fail in production, then fix it.", points: ["Security & access rules", "Database & errors", "Tests & deploys"] },
  { id: "modernize", group: "software", scene: "modernize", title: "Legacy Modernization", desc: "An old system replaced one part at a time, while people keep working in it.", points: ["Step-by-step rewrite", "Data migration", "No long freeze"], proof: ["perth-solar-warehouse"] },
  { id: "devops", group: "software", scene: "deploy", title: "DevOps & Cloud", desc: "Docker builds, automated releases and monitoring.", points: ["Docker & Dokploy", "CI/CD", "Monitoring"], proof: ["perth-solar-warehouse", "giga-rental-system"] },
  { id: "ecommerce", group: "sites", scene: "shop", title: "E-commerce & Payments", desc: "Online stores and checkouts, with product catalogs that AI assistants can read.", points: ["Shopify & WooCommerce", "Checkout", "Payments"], proof: ["giga-commerce", "rizqara-shop"] },
  { id: "wordpress", group: "sites", scene: "migrate", title: "WordPress to Custom Development", desc: "WordPress care and fixes, or a clean move to custom code without losing SEO.", points: ["Care & fixes", "Safe migration", "SEO kept"], proof: ["wp-ministry"] },
  { id: "design", group: "sites", scene: "design", title: "UI/UX Design", desc: "Wireframes, finished screens and a design system your developers can build from.", points: ["Wireframes", "Design systems", "Prototypes"], proof: ["guardian-life-insurance", "rizqara-restaurant"] },
  { id: "technical-seo", group: "seo", scene: "audit", title: "Technical SEO", desc: "I find what stops Google from crawling and indexing your pages, then fix it in the code.", points: ["Crawling & indexing", "Speed & Core Web Vitals", "Redirects & sitemaps"], proof: ["wp-ministry", "perth-solar-warehouse"] },
  { id: "on-page-seo", group: "seo", scene: "serp", title: "On-Page SEO & Content Structure", desc: "Titles, descriptions, headings and internal links that match what people type into search.", points: ["Titles & descriptions", "Headings & links", "Structured data"], proof: ["wp-ministry", "gigaverse"] },
  { id: "ai-search", group: "seo", scene: "answer", title: "AI Search: GEO & AEO", desc: "Pages written and marked up so ChatGPT, Gemini and Google's AI answers can read and quote them.", points: ["Answer-first pages", "Schema & llms.txt", "Citation checks"], proof: ["giga-commerce"] },
  { id: "local-seo", group: "seo", scene: "places", title: "Local & Programmatic SEO", desc: "Pages for every area, service or category you cover, built from your data and not copied by hand.", points: ["Service-area pages", "Directory pages", "Local schema"], proof: ["giga-rental-system", "top-dentistry"] },
];

/** Each group with its services and its picture, which is the one of its main service. */
export const SERVICE_MAP = SERVICE_GROUPS.map((g) => {
  const items = SERVICES_FULL.filter((s) => s.group === g.id);
  return { ...g, items, scene: items[0].scene };
});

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
export const VENTURES: { company: string; role: string; slug: string }[] = [
  { company: "Gigaverse", role: "AI Product Engineer", slug: "gigaverse" },
  { company: "Gigabit", role: "AI Software Engineer", slug: "gigabit-agency" },
  { company: "GigaCommerce", role: "Storefront & Automation Engineer", slug: "giga-commerce" },
  { company: "VectorWiz", role: "Product Engineer, Vector Studio", slug: "vectorwiz" },
  { company: "FormBridge", role: "Product Engineer", slug: "formbridge" },
  { company: "Giga Rental System", role: "Rental Product Engineer", slug: "giga-rental-system" },
  { company: "WP Ministry", role: "WordPress Engineer", slug: "wp-ministry" },
  { company: "Top Dentistry", role: "Directory Product Engineer", slug: "top-dentistry" },
];

/** brief: the three lines the timeline shows. points: the full story, used by the robot. */
export const EXPERIENCE = [
  {
    role: "Lead Software Engineer",
    steps: ["Software Engineer L2", "Lead Software Engineer"],
    company: "Gigabit",
    period: "Jan 2026 – Present",
    meta: "Dhaka, Bangladesh · Promoted from Software Engineer L2",
    brief: ["Delivery of several products at once", "Multi-tenant SaaS and secure APIs", "Mentoring and pull request reviews"],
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
    brief: ["Hospital ERP modules in Laravel and Oracle", "Requirements taken from the hospitals", "Web apps in React and Next.js", "Faster database queries"],
    points: [
      "Developed and improved modules of the H360 hospital ERP with Laravel and Oracle Database, from customer requirements to release.",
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
    brief: ["H360 hospital ERP set up at multiple hospitals", "Training for the staff who use it", "IT services during the rollout", "Two corporate websites"],
    points: [
      "Implemented and managed the H360 hospital ERP at multiple hospitals, including DMHL, KPJ, Unico, Allied and CPH, across all of its modules from registration to HR.",
      "Took customer requirements, led deployment, integration and staff training, and gave IT services during the rollouts.",
      "Built the ERP-integrated Divine Mercy Hospital website and the Guardian Life Insurance corporate website.",
    ],
    tags: ["H360 ERP", "React.js", "Next.js", "Training"],
  },
];

/** stage: what the ring above the school says. years: finished years out of four, drawn as lit floors on the Experience page. logo: the school's own seal, unaltered. */
export const EDUCATION = [
  { title: "B.Sc. in CSE", when: "Ongoing", sub: "Southeast University · Tejgaon, Dhaka", stage: "3rd year", years: 2, logo: "/edu/southeast-university.webp" },
  { title: "Diploma in CSE", when: "Jun 2019 – Nov 2023", sub: "Shariatpur Polytechnic Institute", stage: "Completed", years: 4, logo: "/edu/shariatpur-polytechnic.webp" },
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
