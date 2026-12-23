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
  tagline:
    "I build multi-tenant SaaS, enterprise ERP and real-time web apps, and own them from the first requirement to production.",
  bio: "Software Engineer building enterprise ERP systems, multi-tenant SaaS, and real-time web apps from Dhaka, Bangladesh.",
};

export const NAV = [
  { label: "Home", href: "/", desc: "Start here" },
  { label: "About", href: "/about", desc: "Who I am and how I work" },
  { label: "Experience", href: "/experience", desc: "Roles and what I shipped" },
  { label: "Services", href: "/services", desc: "What I can build for you" },
  { label: "Projects", href: "/projects", desc: "Live products I built" },
  { label: "Tech", href: "/tech", desc: "The tools I use every day" },
  { label: "Blog", href: "/blog", desc: "Notes on building software" },
  { label: "Contact", href: "/contact", desc: "Start a project together" },
];

export const SERVICES: { id: string; icon: IconName; title: string; desc: string; highlight?: boolean }[] = [
  { id: "ai-agents", icon: "sparkles", title: "AI Agents & Automation", desc: "Agents that plan, call tools and finish real work.", highlight: true },
  { id: "fullstack", icon: "code", title: "Full-Stack Web Apps", desc: "Next.js, NestJS & Laravel, from UI to database." },
  { id: "custom", icon: "building", title: "Custom Software & ERP", desc: "Hospital and business systems built around you." },
  { id: "design", icon: "layout", title: "UI/UX Design", desc: "Clean interfaces, design systems and prototypes." },
  { id: "wordpress", icon: "globe", title: "WordPress to Custom", desc: "Move off plugins to fast, custom code." },
  { id: "api", icon: "boxes", title: "APIs, Cloud & DevOps", desc: "Integrations, Docker and CI/CD to production." },
];

export const FOCUS: { scene: SceneKind; title: string; desc: string }[] = [
  { scene: "agent", title: "Agent development", desc: "Agents that plan, call tools, check their work and reply." },
  { scene: "assistant", title: "Personal agents", desc: "An assistant that handles calendar, mail and reminders." },
  { scene: "flow", title: "Work automation", desc: "Forms, sheets, CRM and Slack wired into one flow." },
  { scene: "inbox", title: "Chat automation", desc: "WhatsApp, Instagram and Messenger in one smart inbox." },
  { scene: "call", title: "Calling agents", desc: "Voice agents that answer, book and follow up." },
  { scene: "leads", title: "Lead handling", desc: "Every lead captured, scored and routed in seconds." },
  { scene: "solar", title: "Solar analytics", desc: "Quotes, energy data and dashboards for solar teams." },
  { scene: "hospital", title: "Hospital systems", desc: "ERP for OPD, IPD, pharmacy, lab and billing." },
];

/** fit: what the service suits. proof: projects on this site that show it. */
export const SERVICES_FULL: { id: string; scene: SceneKind; title: string; desc: string; fit: string; points: string[]; proof?: string[] }[] = [
  { id: "ai-agents", scene: "agent", title: "AI Agent Development", desc: "Agents that reason, use your tools and data, and finish multi-step work with checks along the way.", fit: "support answers, document checks and internal tasks with clear rules.", points: ["Tool calling & guardrails", "Evaluation harness", "OpenAI & Claude"], proof: ["formbridge", "giga-commerce"] },
  { id: "automation", scene: "flow", title: "AI Automation & Workflows", desc: "Repetitive work turned into flows that run on their own, with a person only where it matters.", fit: "teams that copy the same data between forms, sheets, email and a CRM.", points: ["Forms → CRM → Slack", "Email & document flows", "Scheduled jobs"], proof: ["psw-energy", "get-project"] },
  { id: "voice", scene: "call", title: "Voice & Calling Agents", desc: "Phone agents that pick up, answer questions, book slots and pass hot calls to your team.", fit: "businesses that miss calls while the team is busy or closed.", points: ["Inbound & outbound", "Live transcripts", "Calendar booking"] },
  { id: "chat", scene: "inbox", title: "Chatbots & Chat Automation", desc: "WhatsApp, Instagram, Messenger and web chat answered from one inbox, day and night.", fit: "shops and services that answer the same questions every day.", points: ["Unified inbox", "Auto-replies", "Human hand-off"], proof: ["giga-commerce", "techno-care"] },
  { id: "leads", scene: "leads", title: "Lead Capture & CRM Automation", desc: "Leads captured from every channel, scored by AI and routed to the right person.", fit: "sales teams that lose leads between the form and the first call.", points: ["Lead scoring", "CRM sync", "Follow-up sequences"], proof: ["get-project", "perth-solar-warehouse"] },
  { id: "assistants", scene: "assistant", title: "Personal AI Assistants", desc: "A private assistant that keeps your calendar, inbox and to-dos moving.", fit: "founders and small teams whose day is spread over too many apps.", points: ["Calendar & mail", "Reminders", "Daily briefs"], proof: ["pengu"] },
  { id: "fullstack", scene: "code", title: "Full-Stack Web Development", desc: "Fast, typed web apps from the database to the last pixel.", fit: "new products, customer portals and admin dashboards.", points: ["Next.js & React", "NestJS & Laravel", "PostgreSQL"], proof: ["tts-academy", "top-dentistry"] },
  { id: "custom", scene: "erp", title: "Custom Software & ERP", desc: "Business and hospital systems shaped around how your team really works.", fit: "work that no ready-made tool fits without workarounds.", points: ["Hospital ERP / HIS", "Inventory & HR", "Reports"], proof: ["h360-hospital-erp", "giga-sourcing"] },
  { id: "saas", scene: "saas", title: "Multi-Tenant SaaS", desc: "One secure codebase serving many customers, each with their own data and brand.", fit: "one product sold to many businesses, each with its own users and data.", points: ["Tenant isolation", "Billing & plans", "Roles & access"], proof: ["giga-rental-system", "vectorwiz"] },
  { id: "design", scene: "design", title: "UI/UX Design", desc: "Interfaces people understand at a glance, from wireframe to design system.", fit: "products that work well but feel hard to use.", points: ["Wireframes", "Design systems", "Prototypes"], proof: ["guardian-life-insurance", "rizqara-restaurant"] },
  { id: "wordpress", scene: "migrate", title: "WordPress to Custom Development", desc: "WordPress care and fixes, or a clean move to custom code without losing SEO.", fit: "sites slowed down by plugins, or ready to grow past WordPress.", points: ["Care & fixes", "Safe migration", "SEO kept"], proof: ["wp-ministry"] },
  { id: "scraping", scene: "browser", title: "Web Scraping & Site Automation", desc: "Bots that log in, click through sites, collect data and fill forms for you.", fit: "research, price checks and forms that someone fills in by hand today.", points: ["Playwright bots", "Data extraction", "Form filling"] },
  { id: "solar", scene: "solar", title: "Solar & Energy Software", desc: "Quote tools, client portals and energy dashboards for solar businesses.", fit: "installers who want quotes, documents and customers in one place.", points: ["Quote calculators", "Client portals", "Energy charts"], proof: ["psw-energy", "perth-solar-warehouse"] },
  { id: "hospital", scene: "hospital", title: "Healthcare Systems", desc: "Clinical and billing software running in real hospitals every day.", fit: "hospitals and clinics that still move between paper and separate tools.", points: ["OPD / IPD / LIS", "Pharmacy & billing", "EMR"], proof: ["h360-hospital-erp", "divine-mercy-hospital"] },
  { id: "api", scene: "api", title: "API & Integrations", desc: "Secure APIs and clean links between your apps, payments and data.", fit: "systems that should share data without anyone exporting a file.", points: ["REST APIs", "Stripe & PayPal", "Webhooks"], proof: ["divine-mercy-hospital", "psw-energy"] },
  { id: "devops", scene: "deploy", title: "DevOps & Cloud", desc: "Reliable builds and releases, from Docker to monitoring.", fit: "teams whose releases are manual, slow or stressful.", points: ["Docker & Dokploy", "CI/CD", "Monitoring"], proof: ["perth-solar-warehouse", "expat-tax-abroad"] },
  { id: "ecommerce", scene: "shop", title: "E-commerce & Payments", desc: "Stores and checkouts that load fast and convert, with AI-ready catalogs.", fit: "stores that need a faster checkout or a catalog AI assistants can read.", points: ["Shopify & WooCommerce", "Checkout", "Payments"], proof: ["giga-commerce", "rizqara-shop"] },
];

/** Shown in full on the Services page: the work with the most live projects behind it. */
const MAIN_IDS = ["ai-agents", "automation", "fullstack", "saas", "custom", "hospital"];
export const MAIN_SERVICES = MAIN_IDS.flatMap((id) => SERVICES_FULL.filter((s) => s.id === id));
export const OTHER_SERVICES = SERVICES_FULL.filter((s) => !MAIN_IDS.includes(s.id));

/** Questions on the Services page. Answers use only facts shown elsewhere on this site. */
export const SERVICE_FAQ: { q: string; a: string }[] = [
  { q: "What kind of projects do you take on?", a: "AI agents and automation, SaaS products, customer portals, business and hospital software, and websites. I can build a new product from the first idea to production, or work on one part of an existing system." },
  { q: "How does a project run?", a: "In five steps: discover, architect, build, test and deploy. We agree on goals and scope first, then data models and APIs. After that I build in small releases, so you can see the product while it grows." },
  { q: "Do you work with clients outside Bangladesh?", a: "Yes. I am based in Dhaka and work worldwide. Products I have worked on serve customers in Australia, the United States and the United Kingdom." },
  { q: "Can you move my WordPress site to custom code without losing SEO?", a: "Keeping your search rankings is part of the plan: pages keep their address or get a redirect, and titles, descriptions and structured data move with the content. If WordPress still fits, I can also maintain and fix it." },
  { q: "What should I send you to get started?", a: "A few lines are enough: what you want to build, who will use it, what exists today and when you need it. Links and screenshots help. You will find the form on the Contact page." },
];

export const PROCESS: { icon: IconName; num: string; hash: string; type: string; title: string; desc: string; log: string }[] = [
  { icon: "search", num: "01", hash: "9f2c1a0", type: "feat", title: "Discover", desc: "Goals, users & requirements.", log: "requirements mapped, scope agreed" },
  { icon: "layout", num: "02", hash: "3b7e4d2", type: "feat", title: "Architect", desc: "Data models, APIs & structure.", log: "schema + API contracts ready" },
  { icon: "code", num: "03", hash: "c41a8f9", type: "feat", title: "Build", desc: "Full-stack, clean code.", log: "compiled, 0 type errors" },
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

export const EXPERIENCE = [
  {
    role: "Lead Software Engineer",
    steps: ["Software Engineer L2", "Lead Software Engineer"],
    company: "Gigabit",
    period: "Jan 2026 — Present",
    meta: "Dhaka, Bangladesh · Promoted from Software Engineer L2",
    points: [
      "Promoted from Software Engineer L2 to Lead; now run delivery across several products at once, from requirements to production.",
      "Built rental SaaS, an online course platform, a sourcing portal and company sites that are live today.",
      "Design multi-tenant architectures, secure APIs and fast PostgreSQL schemas.",
      "Mentor developers and review every pull request; run Docker, Dokploy and CI/CD releases.",
      "Use AI-assisted workflows (Cursor, Claude, OpenAI APIs) to ship faster without cutting corners.",
    ],
    tags: ["Next.js 16", "NestJS", "Prisma", "PostgreSQL", "Stripe", "Redis", "Docker"],
  },
  {
    role: "Software Engineer",
    company: "Nextgen Innovation Ltd.",
    period: "Dec 2024 — Jan 2026",
    meta: "Dhaka, Bangladesh",
    points: [
      "Developed and enhanced a Hospital Information Management System (ERP) using Laravel and Oracle Database.",
      "Built highly-available web applications with JavaScript, React, Next.js, and Node.js.",
      "Ran bug analysis, debugging, and database optimization for stable production releases.",
      "Supported API integration with internal and third-party systems.",
    ],
    tags: ["Laravel", "Oracle", "React", "Next.js", "Node.js"],
  },
  {
    role: "Software Implementation Engineer",
    company: "Nextgen Innovation Ltd.",
    period: "Aug 2023 — Dec 2024",
    meta: "Dhaka, Bangladesh",
    points: [
      "Implemented and managed H360 ERP across five hospitals — DMHL, KPJ, Unico, Allied, and CPH — covering OPD to HRMS.",
      "Led deployment, integration, and end-user training for smooth operations.",
      "Built the ERP-integrated Divine Mercy Hospital website and the Guardian Life Insurance corporate website.",
    ],
    tags: ["H360 ERP", "React.js", "Next.js", "Training"],
  },
];

export const EDUCATION = [
  { title: "B.Sc. in CSE", when: "3rd Year · Ongoing", sub: "Southeast University · Tejgaon, Dhaka", score: "Current CGPA 3.60 / 4.00" },
  { title: "Diploma in CSE", when: "Jun 2019 — Nov 2023", sub: "Shariatpur Polytechnic Institute", score: "CGPA 3.75 / 4.00" },
];

export const CERTS = [
  { title: "CS Fundamentals with Phitron", when: "Sep 2025 — Present", sub: "Programming Hero · Batch 8", logo: "/certs/phitron.png", org: "Phitron" },
  { title: "Complete Web Development", when: "Jan — Jul 2023", sub: "Programming Hero · Batch 7", logo: "/certs/programming-hero.png", org: "Programming Hero" },
  { title: "Web Development & Design", when: "3 Months", sub: "Kaizen IT Ltd. · Industrial Attachment", logo: "/certs/kaizen-it.png", org: "Kaizen IT Ltd." },
  { title: "Mobile Game & App Development", when: "Feb — Jul 2022", sub: "ICT Division", logo: "/certs/ict-division.png", org: "ICT Division" },
];

export const THEMES: { id: string; label: string; icon: IconName }[] = [
  { id: "mint", label: "Mint", icon: "leaf" },
  { id: "sage", label: "Sage", icon: "mountain" },
  { id: "peach", label: "Peach", icon: "sun" },
  { id: "butter", label: "Butter", icon: "sparkles" },
  { id: "sky", label: "Sky", icon: "cloudTheme" },
];
