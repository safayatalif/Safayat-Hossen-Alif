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
  { label: "Projects", href: "/projects", desc: "Live products and case studies" },
  { label: "Tech", href: "/tech", desc: "The tools I use every day" },
  { label: "Blog", href: "/blog", desc: "Notes on building software" },
  { label: "Contact", href: "/contact", desc: "Start a project together" },
];

export const STATS = [
  { n: "3+", l: "Years shipping" },
  { n: "11", l: "Live products" },
  { n: "5", l: "Hospitals on my ERP" },
];

export const SERVICES: { icon: IconName; title: string; desc: string; highlight?: boolean }[] = [
  { icon: "sparkles", title: "AI Agents & Automation", desc: "Agents that plan, call tools and finish real work.", highlight: true },
  { icon: "code", title: "Full-Stack Web Apps", desc: "Next.js, NestJS & Laravel, from UI to database." },
  { icon: "building", title: "Custom Software & ERP", desc: "Hospital and business systems built around you." },
  { icon: "layout", title: "UI/UX Design", desc: "Clean interfaces, design systems and prototypes." },
  { icon: "globe", title: "WordPress to Custom", desc: "Move off plugins to fast, custom code." },
  { icon: "boxes", title: "APIs, Cloud & DevOps", desc: "Integrations, Docker and CI/CD to production." },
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

export const SERVICES_FULL: { id: string; scene: SceneKind; title: string; desc: string; points: string[] }[] = [
  { id: "ai-agents", scene: "agent", title: "AI Agent Development", desc: "Agents that reason, use your tools and data, and finish multi-step work with checks along the way.", points: ["Tool calling & guardrails", "Evaluation harness", "OpenAI & Claude"] },
  { id: "automation", scene: "flow", title: "AI Automation & Workflows", desc: "Repetitive work turned into flows that run on their own, with a person only where it matters.", points: ["Forms → CRM → Slack", "Email & document flows", "Scheduled jobs"] },
  { id: "voice", scene: "call", title: "Voice & Calling Agents", desc: "Phone agents that pick up, answer questions, book slots and pass hot calls to your team.", points: ["Inbound & outbound", "Live transcripts", "Calendar booking"] },
  { id: "chat", scene: "inbox", title: "Chatbots & Chat Automation", desc: "WhatsApp, Instagram, Messenger and web chat answered from one inbox, day and night.", points: ["Unified inbox", "Auto-replies", "Human hand-off"] },
  { id: "leads", scene: "leads", title: "Lead Capture & CRM Automation", desc: "Leads captured from every channel, scored by AI and routed to the right person.", points: ["Lead scoring", "CRM sync", "Follow-up sequences"] },
  { id: "assistants", scene: "assistant", title: "Personal AI Assistants", desc: "A private assistant that keeps your calendar, inbox and to-dos moving.", points: ["Calendar & mail", "Reminders", "Daily briefs"] },
  { id: "fullstack", scene: "code", title: "Full-Stack Web Development", desc: "Fast, typed web apps from the database to the last pixel.", points: ["Next.js & React", "NestJS & Laravel", "PostgreSQL"] },
  { id: "custom", scene: "erp", title: "Custom Software & ERP", desc: "Business and hospital systems shaped around how your team really works.", points: ["Hospital ERP / HIS", "Inventory & HR", "Reports"] },
  { id: "saas", scene: "saas", title: "Multi-Tenant SaaS", desc: "One secure codebase serving many customers, each with their own data and brand.", points: ["Tenant isolation", "Billing & plans", "Roles & access"] },
  { id: "design", scene: "design", title: "UI/UX Design", desc: "Interfaces people understand at a glance, from wireframe to design system.", points: ["Wireframes", "Design systems", "Prototypes"] },
  { id: "wordpress", scene: "migrate", title: "WordPress to Custom Development", desc: "WordPress care and fixes, or a clean move to custom code without losing SEO.", points: ["Care & fixes", "Safe migration", "SEO kept"] },
  { id: "scraping", scene: "browser", title: "Web Scraping & Site Automation", desc: "Bots that log in, click through sites, collect data and fill forms for you.", points: ["Playwright bots", "Data extraction", "Form filling"] },
  { id: "solar", scene: "solar", title: "Solar & Energy Software", desc: "Quote tools, client portals and energy dashboards for solar businesses.", points: ["Quote calculators", "Client portals", "Energy charts"] },
  { id: "hospital", scene: "hospital", title: "Healthcare Systems", desc: "Clinical and billing software running in real hospitals every day.", points: ["OPD / IPD / LIS", "Pharmacy & billing", "EMR"] },
  { id: "api", scene: "api", title: "API & Integrations", desc: "Secure APIs and clean links between your apps, payments and data.", points: ["REST APIs", "Stripe & PayPal", "Webhooks"] },
  { id: "devops", scene: "deploy", title: "DevOps & Cloud", desc: "Reliable builds and releases, from Docker to monitoring.", points: ["Docker & Dokploy", "CI/CD", "Monitoring"] },
  { id: "ecommerce", scene: "shop", title: "E-commerce & Payments", desc: "Stores and checkouts that load fast and convert, with AI-ready catalogs.", points: ["Shopify & WooCommerce", "Checkout", "Payments"] },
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
