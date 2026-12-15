export type Media = { kind: "image" | "video"; src?: string };

export type Project = {
  slug: string;
  title: string;
  category: string; // filter group
  cat: string; // display subtitle
  excerpt: string;
  tags: string[];
  featured?: boolean;
  cover: Media;
  link?: string;
  info: { k: string; v: string }[];
  overview: string[];
  challenge?: string;
  features: string[];
  impact?: string;
  gallery: Media[];
};

export const PROJECTS: Project[] = [
  {
    slug: "h360-hospital-erp",
    title: "H360 — Hospital ERP",
    category: "ERP / HIS",
    cat: "Enterprise HIS / ERP · Laravel · Oracle",
    excerpt:
      "A scalable Hospital ERP digitizing operations across 11 modules — OPD to HRMS. Optimized Oracle queries for clinical & billing, deployed across five hospitals.",
    tags: ["Laravel", "Oracle", "jQuery", "REST"],
    featured: true,
    cover: { kind: "video" },
    link: "https://development.nextgenitltd.com/login",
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
    impact:
      "H360 now runs across five hospitals — DMHL, KPJ, Unico, Allied, and CPH — covering OPD, IPD, Pharmacy, LIS, RIS, EMR, Billing, Inventory, SCM, Accounts, and HRMS, giving each site a single connected system for daily operations.",
    gallery: [{ kind: "image" }, { kind: "image" }, { kind: "video" }],
  },
  {
    slug: "medicare-point",
    title: "Medicare Point",
    category: "SaaS",
    cat: "Online Medicine Booking · React · Node",
    excerpt:
      "A top-ranked Endgame team project: medicine booking, prescription upload, lab tests, SSL Commerz payments, Firebase auth & real-time order updates.",
    tags: ["React", "Node.js", "MongoDB", "Firebase"],
    cover: { kind: "video" },
    link: "https://medicare-point-1bbbf.web.app/",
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
    gallery: [{ kind: "image" }, { kind: "image" }, { kind: "video" }],
  },
  {
    slug: "divine-mercy-hospital",
    title: "Divine Mercy Hospital",
    category: "Websites",
    cat: "ERP-Integrated Website · Next.js",
    excerpt:
      "Official hospital website integrated with ERP modules for online appointments, payments, and real-time data synchronization.",
    tags: ["Next.js", "Node.js", "ERP Sync"],
    cover: { kind: "image" },
    link: "https://divinemercyhospital.com/",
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
    gallery: [{ kind: "image" }, { kind: "image" }],
  },
  {
    slug: "guardian-life-insurance",
    title: "Guardian Life Insurance",
    category: "Websites",
    cat: "Corporate Website · Next.js",
    excerpt:
      "Developed and deployed the corporate website — a clean, responsive, high-performance marketing site with strong UI/UX.",
    tags: ["React", "Next.js", "Responsive"],
    cover: { kind: "image" },
    link: "https://www.guardianlife.com.bd/",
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
    gallery: [{ kind: "image" }, { kind: "image" }],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const PROJECT_CATEGORIES = ["All", "ERP / HIS", "SaaS", "Websites"];
