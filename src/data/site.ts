import type { IconName } from "@/components/icons";

export const SITE = {
  name: "Safayat Hossen Alif",
  role: "Lead Software Engineer",
  email: "safayatalif2021@gmail.com",
  phone: "+880 1518 957121",
  phoneHref: "+8801518957121",
  location: "Nikunja-2, Dhaka-1229, Bangladesh",
  shortLocation: "Dhaka, Bangladesh",
  github: "https://github.com/safayatalif",
  linkedin: "https://www.linkedin.com/in/safayatalif2021/",
  tagline:
    "I design and build enterprise HIS/ERP systems, multi-tenant SaaS platforms, and real-time web applications — owning delivery from requirements to cloud production.",
  bio: "Lead Software Engineer building enterprise ERP systems, multi-tenant SaaS, and real-time web apps from Dhaka, Bangladesh.",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Tech", href: "/tech" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { n: "3+", l: "Years Experience" },
  { n: "4,000+", l: "Commits in 2026" },
  { n: "17", l: "Products Shipped" },
  { n: "5", l: "Hospital Deployments" },
];

/** GitHub activity, counted with GitHub commit search on 15 Dec 2026. */
export const GITHUB = {
  workLogin: "safayat-gigabit",
  personalLogin: "safayatalif",
  publicRepos: 80,
  workCommits2026: 4017,
  personalCommits: 872,
  orgs: [
    { name: "GigabitHQ", commits: 3082, text: "Gigabit's own products and client platforms" },
    { name: "McKercher", commits: 802, text: "Solar group: portals, quoting and websites" },
    { name: "NovaSapienLabsHQ", commits: 133, text: "Booking and venture products" },
  ],
  monthly2026: [
    { m: "Jan", n: 162 }, { m: "Feb", n: 79 }, { m: "Mar", n: 76 }, { m: "Apr", n: 190 },
    { m: "May", n: 696 }, { m: "Jun", n: 453 }, { m: "Jul", n: 502 }, { m: "Aug", n: 328 },
    { m: "Sep", n: 445 }, { m: "Oct", n: 532 }, { m: "Nov", n: 330 }, { m: "Dec", n: 228 },
  ],
};

export const TECH_ROW_1: { label: string; icon: IconName }[] = [
  { label: "NestJS", icon: "code" },
  { label: "Next.js", icon: "code" },
  { label: "React", icon: "code" },
  { label: "TypeScript", icon: "code" },
  { label: "Laravel", icon: "code" },
  { label: "PostgreSQL", icon: "database" },
  { label: "Oracle", icon: "database" },
];
export const TECH_ROW_2: { label: string; icon: IconName }[] = [
  { label: "Socket.IO", icon: "zap" },
  { label: "Redis", icon: "database" },
  { label: "BullMQ", icon: "zap" },
  { label: "Docker", icon: "boxes" },
  { label: "Node.js", icon: "code" },
  { label: "MongoDB", icon: "database" },
  { label: "Git", icon: "gitBranch" },
];

export const SERVICES: { icon: IconName; title: string; desc: string; highlight?: boolean }[] = [
  { icon: "code", title: "Full-Stack Development", desc: "End-to-end apps with React, Next.js, NestJS & Laravel.", highlight: true },
  { icon: "building", title: "Enterprise ERP / HIS", desc: "Hospital & business systems from clinical to billing." },
  { icon: "zap", title: "Real-Time & SaaS", desc: "Multi-tenant platforms & live features with Socket.IO." },
  { icon: "boxes", title: "API & DevOps", desc: "Secure REST APIs, Docker, Dokploy & CI/CD." },
];

export const SERVICES_FULL: {
  icon: IconName; title: string; desc: string; points: string[];
}[] = [
  { icon: "code", title: "Full-Stack Web Development", desc: "End-to-end web applications built with modern JavaScript and PHP stacks, from UI to database.", points: ["React, Next.js & NestJS applications", "Laravel & Node.js backends", "Clean, responsive UI/UX"] },
  { icon: "building", title: "Enterprise ERP / HIS Systems", desc: "Hospital and business management systems covering clinical, billing, and operational workflows.", points: ["OPD, IPD, Pharmacy, LIS, RIS, EMR", "Billing, Inventory, SCM, HRMS", "Deployment & end-user training"] },
  { icon: "layout", title: "Multi-Tenant SaaS Platforms", desc: "Scalable, isolated SaaS architectures that serve many clients from one secure codebase.", points: ["Tenant isolation & data security", "Normalized, high-performance schemas", "Role-based access control"] },
  { icon: "zap", title: "Real-Time Systems & Jobs", desc: "Live, event-driven features and reliable background processing at scale.", points: ["Socket.IO live updates", "Redis caching & pub/sub", "BullMQ background workers"] },
  { icon: "shield", title: "API Design & Integration", desc: "Secure, well-documented REST APIs and clean integrations with internal and third-party systems.", points: ["RESTful API architecture", "Payment & auth integrations", "Automation & data exchange"] },
  { icon: "boxes", title: "DevOps & Cloud Deployment", desc: "Reliable build, release, and deployment pipelines to cloud production.", points: ["Dockerized environments", "Dokploy & CI/CD pipelines", "Monitoring & stable releases"] },
];

export const PROCESS: { icon: IconName; num: string; title: string; desc: string }[] = [
  { icon: "search", num: "01", title: "Discover", desc: "Goals, users & requirements." },
  { icon: "layout", num: "02", title: "Architect", desc: "Data models, APIs & structure." },
  { icon: "code", num: "03", title: "Build", desc: "Full-stack, clean code." },
  { icon: "check", num: "04", title: "Test", desc: "QA & DB optimization." },
  { icon: "rocket", num: "05", title: "Deploy", desc: "CI/CD to production & support." },
];

export const SKILLS: { icon: IconName; title: string; items: string[] }[] = [
  { icon: "code", title: "Languages", items: ["JavaScript", "TypeScript", "PHP", "SQL", "C", "C++", "Java", "Python"] },
  { icon: "monitor", title: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Redux", "Bootstrap", "jQuery"] },
  { icon: "server", title: "Backend", items: ["NestJS", "Node.js", "Express.js", "Laravel", "REST API", "Redis", "BullMQ", "Socket.IO", "Prisma", "Drizzle"] },
  { icon: "database", title: "Databases", items: ["PostgreSQL", "Oracle", "MySQL", "MongoDB", "Supabase"] },
  { icon: "boxes", title: "DevOps & Tools", items: ["Git", "GitHub", "GitLab", "Docker", "Dokploy", "CI/CD", "Postman", "DBeaver"] },
  { icon: "sparkles", title: "AI & Workflows", items: ["Cursor", "Claude", "OpenAI APIs", "Agentic workflows"] },
];

export const EXPERIENCE = [
  {
    role: "Lead Software Engineer",
    company: "Gigabit",
    period: "Jan 2026 — Present",
    meta: "Dhaka, Bangladesh · Promoted from Software Engineer L2",
    points: [
      "Head cross-project development, define technical direction, and own the full delivery lifecycle from requirement analysis to cloud production deployment.",
      "Lead and mentor a team of developers across concurrent enterprise and SaaS projects; enforce coding standards through pull request reviews.",
      "Design multi-tenant architectures, secure RESTful APIs, and normalized, high-performance database schemas.",
      "Build real-time features and background workers using NestJS, Next.js, PostgreSQL, Redis, BullMQ, and Socket.IO.",
      "Supervise build/release workflows with Docker, Dokploy, and CI/CD; integrate AI-assisted workflows (Cursor, Claude, OpenAI APIs).",
    ],
    tags: ["NestJS", "Next.js", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "Docker"],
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
  { title: "CS Fundamentals with Phitron", when: "Sep 2025 — Present", sub: "Programming Hero · Batch 8" },
  { title: "Complete Web Development", when: "Jan — Jul 2023", sub: "Programming Hero · Batch 7" },
  { title: "Web Development & Design", when: "3 Months", sub: "Kaizen IT Ltd. · Industrial Attachment" },
  { title: "Mobile Game & App Development", when: "Feb — Jul 2022", sub: "ICT Division" },
];

export const THEMES: { id: string; label: string; icon: IconName }[] = [
  { id: "mint", label: "Mint", icon: "leaf" },
  { id: "sage", label: "Sage", icon: "mountain" },
  { id: "peach", label: "Peach", icon: "sun" },
  { id: "butter", label: "Butter", icon: "sparkles" },
  { id: "sky", label: "Sky", icon: "cloudTheme" },
];
