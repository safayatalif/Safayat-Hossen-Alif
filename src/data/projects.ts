export type Media = { kind: "image" | "video"; src?: string };

export type Project = {
  slug: string;
  title: string;
  /** filter group */
  category: string;
  /** short display subtitle */
  cat: string;
  excerpt: string;
  tags: string[];
  /** slugs from data/tech.ts */
  tech: string[];
  featured?: boolean;
  /** shipped product that is live on the web today */
  live?: boolean;
  role: string;
  year: string;
  /** public live URL */
  link?: string;
  /** public repository (personal projects only) */
  repo?: string;
  cover: Media;
  overview: string;
  features: string[];
  /** extra screenshots / videos: { kind: "image", src: "/work/x.webp" } */
  gallery: Media[];
};

const GH = "https://github.com/safayatalif";

export const PROJECTS: Project[] = [
  // ───────────── priority sites (round 5)
  {
    slug: "gigaverse",
    title: "Gigaverse",
    category: "Platforms",
    cat: "Venture studio website",
    excerpt: "The studio site for a group that turns service businesses into software: portfolio pages for each product, plus internal tools like an email-signature generator.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    tech: ["nextjs", "react", "typescript", "tailwind", "vercel", "github"],
    featured: true,
    live: true,
    role: "Full-stack engineer",
    year: "2026",
    link: "https://gigaverse.global",
    cover: { kind: "image", src: "/work/gigaverse.webp" },
    overview:
      "A venture studio site that presents each company the studio builds. I added the product pages for the rental, WordPress-care and AI products, and built a small email-signature generator the team uses every day.",
    features: [
      "Product pages for each company in the studio",
      "Email-signature generator for the whole team",
      "Fast, static-first pages with clean SEO",
    ],
    gallery: [],
  },
  {
    slug: "giga-commerce",
    title: "GigaCommerce",
    category: "Platforms",
    cat: "Agentic commerce for Shopify & Amazon",
    excerpt: "An agentic-commerce agency site: brand agents that answer shoppers, checkout inside chat, and AI-ready product catalogs for Shopify and Amazon stores.",
    tags: ["Next.js", "AI agents", "Shopify"],
    tech: ["nextjs", "react", "typescript", "tailwind", "ai-workflows", "vercel", "github"],
    featured: true,
    live: true,
    role: "Storefront & automation engineer",
    year: "2026",
    link: "https://gigacommerce.co",
    cover: { kind: "image", src: "/work/giga-commerce.webp" },
    overview:
      "GigaCommerce helps online stores get found and bought from inside AI assistants. I work on the storefront and automation side: the admin, the live agent demo and keeping the app secure and up to date.",
    features: [
      "Live brand-agent demo with checkout inside the chat",
      "Free AI-readiness score for any store",
      "Admin area for operators, kept patched and secure",
    ],
    gallery: [],
  },
  {
    slug: "wp-ministry",
    title: "WP Ministry",
    category: "Platforms",
    cat: "WordPress care & fixes",
    excerpt: "WordPress care plans, emergency fixes and a library of error guides and free tools, with fixed prices and a free diagnosis.",
    tags: ["WordPress", "SEO", "Next.js"],
    tech: ["nextjs", "react", "typescript", "php", "vercel", "github"],
    featured: true,
    live: true,
    role: "WordPress engineer",
    year: "2026",
    link: "https://wpministry.co",
    cover: { kind: "image", src: "/work/wp-ministry.webp" },
    overview:
      "A WordPress maintenance and repair service with a large self-help library. I build the SEO and Search Console error guides, cost guides and the structured data that helps them rank.",
    features: [
      "Error-fix guides for Search Console and WordPress",
      "Free tools: debug-log decoder, redirect and sitemap checks",
      "Care plans, one-time fixes and white-label work for agencies",
    ],
    gallery: [],
  },
  // ───────────── live products (2026)
  {
    slug: "giga-rental-system",
    title: "Giga Rental System",
    category: "SaaS",
    cat: "Party & inflatable rental SaaS",
    excerpt: "Multi-tenant booking software for party and inflatable rental businesses: storefront, online booking, contracts, payments and delivery planning.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    tech: ["nextjs", "react", "typescript", "tailwind", "prisma", "postgresql", "stripe", "paypal", "zod", "resend", "dokploy", "github"],
    featured: true,
    live: true,
    role: "Lead engineer",
    year: "2026",
    link: "https://gigarentalsystem.com",
    cover: { kind: "image", src: "/work/gigarentalsystem.webp" },
    overview:
      "A SaaS that gives each rental company its own branded storefront and back office. Customers check dates, book and pay online; the owner runs inventory, contracts and deliveries from one dashboard. I led the product, writing most of the storefront, booking engine and billing.",
    features: [
      "Multi-tenant storefront with SEO-ready service-area pages",
      "Booking engine with live availability and a customer portal",
      "Online contract signing, Stripe and PayPal payments",
      "Delivery zones drawn on a map, plus Google reviews sync",
    ],
    gallery: [],
  },
  {
    slug: "tts-academy",
    title: "TTS Academy",
    category: "Platforms",
    cat: "Online course platform (LMS)",
    excerpt: "An online learning platform for continuing-education courses: catalog, checkout, lessons, quizzes and certificates.",
    tags: ["Next.js 16", "Prisma", "Zod", "Playwright"],
    tech: ["nextjs", "react", "typescript", "tailwind", "prisma", "postgresql", "zod", "stripe", "resend", "playwright", "github"],
    featured: true,
    live: true,
    role: "Full-stack engineer",
    year: "2026",
    link: "https://ttsacademy.net",
    cover: { kind: "image", src: "/work/ttsacademy.webp" },
    overview:
      "A course platform where learners buy a course, work through lessons and download a certificate when they finish. I built much of the admin side and the checkout, and hardened the app for production.",
    features: [
      "Admin for users, courses, enrollments, refunds and reviews",
      "Secure checkout with strict security headers and rate limits",
      "Certificate PDFs generated on completion",
      "End-to-end tests with Playwright",
    ],
    gallery: [],
  },
  {
    slug: "giga-sourcing",
    title: "Giga Sourcing",
    category: "Platforms",
    cat: "Apparel sourcing platform",
    excerpt: "A buyer portal and operations app for an apparel buying house: quotes, tech packs, orders and a multi-language site.",
    tags: ["Next.js", "PostgreSQL", "i18n", "Sentry"],
    tech: ["nextjs", "react", "typescript", "tailwind", "postgresql", "zod", "sentry", "resend", "github"],
    live: true,
    role: "Full-stack engineer",
    year: "2026",
    link: "https://gigasourcingbd.com",
    cover: { kind: "image", src: "/work/gigasourcing.webp" },
    overview:
      "A public site plus a portal where overseas buyers request quotes and follow orders, and the team runs sales and operations. I worked on the portal, the PDF documents and the translated site.",
    features: [
      "Buyer portal with quotes and order tracking",
      "Quote and tech-pack PDFs generated on the server",
      "Site in five languages with a review step for translations",
      "Error monitoring with Sentry",
    ],
    gallery: [],
  },
  {
    slug: "gigabit-agency",
    title: "Gigabit",
    category: "Websites",
    cat: "Software agency website",
    excerpt: "The website of a software and AI-agent studio, with client stories, video case studies and an email-signature tool.",
    tags: ["Next.js", "Tailwind", "Vercel"],
    tech: ["nextjs", "react", "typescript", "tailwind", "vercel", "github"],
    live: true,
    role: "Full-stack engineer",
    year: "2026",
    link: "https://gigabit.agency",
    cover: { kind: "image", src: "/work/gigabit.webp" },
    overview:
      "The public site of the studio I work at. I built client-story pages with click-to-play video, an email-signature generator for the team, and parts of an internal team dashboard.",
    features: [
      "Client stories with lightweight click-to-play video",
      "Email-signature generator for the whole team",
      "Internal dashboard with sortable tables and a shared inbox",
    ],
    gallery: [],
  },
  {
    slug: "expat-tax-abroad",
    title: "Expat Tax Abroad",
    category: "Websites",
    cat: "Tax-service website & admin",
    excerpt: "A website for a US expat tax service, with an admin area for form submissions and email templates.",
    tags: ["Next.js", "Dokploy"],
    tech: ["nextjs", "react", "typescript", "tailwind", "resend", "dokploy", "github"],
    live: true,
    role: "Full-stack engineer",
    year: "2026",
    link: "https://expattaxabroad.com",
    cover: { kind: "image", src: "/work/expattaxabroad.webp" },
    overview:
      "A service website that turns visitors into clients. I built the admin dashboard for incoming forms, editable email templates and an outbound email log, and set up deployment.",
    features: [
      "Dashboard for form submissions",
      "Editable email templates and an email log",
      "Mobile-friendly navigation and self-hosted deploys",
    ],
    gallery: [],
  },
  {
    slug: "vectorwiz",
    title: "VectorWiz",
    category: "SaaS",
    cat: "Vector-conversion SaaS",
    excerpt: "Upload artwork, get hand-drawn vector files back. Subscriptions, credit packs, a designer workspace and an admin CMS in one app.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
    tech: ["nextjs", "react", "typescript", "tailwind", "prisma", "postgresql", "stripe", "authjs", "resend", "vercel", "github"],
    featured: true,
    live: true,
    role: "Lead engineer",
    year: "2026",
    link: "https://vectorwiz.com",
    cover: { kind: "image", src: "/work/vectorwiz.webp" },
    overview:
      "A vector-conversion service sold as SaaS. One Next.js codebase runs the marketing site, the customer dashboard, the designer workspace and the back office. I designed the order flow, the credit and subscription billing and the admin CMS.",
    features: [
      "Order pipeline from upload to delivery, with revisions",
      "Stripe subscriptions, credit packs and safe webhooks",
      "Audit-friendly credit ledger",
      "Admin CMS and automated email at every step",
    ],
    gallery: [],
  },
  {
    slug: "psw-energy",
    title: "PSW Energy",
    category: "Platforms",
    cat: "Solar website + customer portal",
    excerpt: "Website and the myPSW customer portal for a Perth solar and battery installer: project tracking, documents and support in one place.",
    tags: ["React", "Node.js", "PostgreSQL", "Queues"],
    tech: ["react", "typescript", "nextjs", "express", "nodejs", "drizzle", "postgresql", "bullmq", "redis", "socketio", "docker", "github"],
    featured: true,
    live: true,
    role: "Technical lead",
    year: "2025 — 2026",
    link: "https://pswenergy.com.au",
    cover: { kind: "image", src: "/work/pswenergy.webp" },
    overview:
      "PSW Energy installs solar and batteries across Western Australia. I led the customer portal, where every customer follows their installation, sees documents and talks to the team, and worked on the public website.",
    features: [
      "Installation timeline with documents and status",
      "Tickets and messaging with live updates",
      "Background sync with the company's CRM and files",
      "Role-based access for customers and staff",
    ],
    gallery: [],
  },
  {
    slug: "perth-solar-warehouse",
    title: "Perth Solar Warehouse",
    category: "Websites",
    cat: "Solar retail website",
    excerpt: "A full rebuild of a solar retailer's website with an editable CMS, lead capture and strong SEO.",
    tags: ["Next.js", "Supabase", "SEO"],
    tech: ["nextjs", "typescript", "supabase", "postgresql", "tailwind", "resend", "vercel", "github"],
    featured: true,
    live: true,
    role: "Lead engineer",
    year: "2026",
    link: "https://perthsolarwarehouse.com.au",
    cover: { kind: "image", src: "/work/perthsolarwarehouse.webp" },
    overview:
      "Perth Solar Warehouse sells solar, batteries and EV chargers in Western Australia. I led the rebuild so the marketing team edits every page themselves and leads go straight to sales.",
    features: [
      "Admin CMS for every page",
      "Lead forms with email alerts",
      "SEO, structured data and fast pages",
      "CI with preview deployments",
    ],
    gallery: [],
  },
  {
    slug: "top-dentistry",
    title: "Top Dentistry",
    category: "Platforms",
    cat: "Dental platform · US, UK, AU",
    excerpt: "A dental platform with region-based sites: patients find a dentist, and practices get growth and operations tools.",
    tags: ["Next.js", "Drizzle", "PostgreSQL"],
    tech: ["nextjs", "typescript", "drizzle", "postgresql", "tailwind", "docker", "github"],
    live: true,
    role: "Core engineer",
    year: "2026",
    link: "https://topdentistry.co",
    cover: { kind: "image", src: "/work/topdentistry.webp" },
    overview:
      "Top Dentistry serves patients and dental practices in the US, the UK and Australia. I built product features across the web app and its background worker, on one shared typed schema.",
    features: [
      "Region chooser and localized sites",
      "Find-a-dentist search for patients",
      "Growth and operations tools for practices",
      "Background worker for sync and scheduled jobs",
    ],
    gallery: [],
  },
  {
    slug: "formbridge",
    title: "FormBridge",
    category: "SaaS",
    cat: "Company formation + AI back office",
    excerpt: "Form a US company, then let auditable AI agents keep books, tax and compliance on track.",
    tags: ["Next.js", "AI agents", "PostgreSQL", "Stripe"],
    tech: ["nextjs", "typescript", "prisma", "postgresql", "stripe", "authjs", "resend", "ai-workflows", "github"],
    featured: true,
    live: true,
    role: "Core engineer",
    year: "2026",
    link: "https://formbridge.co",
    cover: { kind: "image", src: "/work/formbridge.webp" },
    overview:
      "FormBridge helps founders form a US company and keeps it in good standing. AI agents prepare the recurring work and every step they take is logged for review. I worked on onboarding, payments, background jobs and the agent workflows.",
    features: [
      "Formation onboarding with payments",
      "AI agents with a full audit trail",
      "Postgres job queue for long-running work",
      "Role-based dashboards and email",
    ],
    gallery: [],
  },
  {
    slug: "ncpho",
    title: "NCPHO",
    category: "Platforms",
    cat: "Public health records hub",
    excerpt: "A public hub for healthcare records and complaints, with dashboards for admins, journalists and providers.",
    tags: ["Next.js", "Supabase", "Stripe"],
    tech: ["nextjs", "react", "typescript", "supabase", "postgresql", "stripe", "vercel"],
    live: true,
    role: "Software engineer",
    year: "2026",
    link: "https://ncpho.org",
    cover: { kind: "image", src: "/work/ncpho.webp" },
    overview:
      "NCPHO is a public healthcare accountability platform. People file and follow complaints, and admins, journalists and providers each work from their own dashboard.",
    features: [
      "Public complaints portal with tracking",
      "Role-based dashboards",
      "Row-level security on every table",
      "Online donations",
    ],
    gallery: [],
  },
  // ───────────── built at Rizqara (live)
  {
    slug: "rizqara-solution",
    title: "RizQara Solution",
    category: "SaaS",
    cat: "POS & retail management",
    excerpt: "A point-of-sale and retail app for shops, built to ring up sales fast and keep an eye on stock and takings.",
    tags: ["React", "Node.js", "MongoDB"],
    tech: ["react", "nextjs", "typescript", "tailwind", "nodejs", "express", "mongodb", "vercel"],
    live: true,
    role: "Team build at Rizqara",
    year: "",
    link: "https://rizqarasolution.vercel.app/",
    cover: { kind: "image", src: "/work/rq-rizqara-solution.webp" },
    overview:
      "RizQara Solution gives a shop one place to sell and track: a quick checkout for the counter and a back office for products and sales.",
    features: ["Quick checkout for the counter", "Product and stock tracking", "Sales overview", "Secure staff sign-in"],
    gallery: [],
  },
  {
    slug: "rsiclub",
    title: "RizQara Science & Innovation Club",
    category: "Platforms",
    cat: "Student innovation club platform",
    excerpt: "Website and member portal for a student science and innovation club: programs, projects, events, achievements and sign-ups.",
    tags: ["React", "Node.js", "MongoDB"],
    tech: ["react", "tailwind", "nodejs", "express", "mongodb", "vercel"],
    live: true,
    role: "Team build at Rizqara",
    year: "2026",
    link: "https://rsiclub.vercel.app",
    cover: { kind: "image", src: "/work/rq-rsiclub.webp" },
    overview:
      "The club's home on the web. Students explore programs and projects, follow events and achievements, and join through a member portal.",
    features: ["Programs, projects and events pages", "Member sign-up and dashboard", "Achievements and gallery", "Support and sponsorship section"],
    gallery: [],
  },
  {
    slug: "rizqara-restaurant",
    title: "Rizqara Restaurant",
    category: "Websites",
    cat: "Restaurant ordering & reservations",
    excerpt: "Restaurant website with an online menu and cart, table reservations, catering and a gallery.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    tech: ["react", "nextjs", "tailwind", "redux", "nodejs", "express", "mongodb"],
    live: true,
    role: "Team build at Rizqara",
    year: "2026",
    link: "https://rizqararestaurant.vercel.app/",
    cover: { kind: "image", src: "/work/rq-rizqara-restaurant.webp" },
    overview:
      "A full restaurant site where guests browse the menu by category, add dishes to a cart, book a table or ask about catering.",
    features: ["Menu by category with cart", "Table reservation form", "Catering and gallery pages", "Location map and opening hours"],
    gallery: [],
  },
  {
    slug: "rizqara-shop",
    title: "RizQara Shop",
    category: "Websites",
    cat: "Handmade gifts e-commerce",
    excerpt: "Bangla-first online shop for handmade gifts and custom sketches, with photo search, wishlist, cart and order tracking.",
    tags: ["E-commerce", "Bangla", "Custom orders"],
    tech: [],
    live: true,
    role: "Team build at Rizqara",
    year: "2026",
    link: "https://www.rizqarashop.me/",
    cover: { kind: "image", src: "/work/rq-rizqara-shop.webp" },
    overview:
      "An online store for handmade gifts, clay art, wall art and plants. Shoppers can order custom sketches from their own photos and track orders by invoice number.",
    features: ["Search by text or by photo", "Custom sketch and custom design orders", "Wishlist, cart and offers", "Order tracking by invoice"],
    gallery: [],
  },
  {
    slug: "zero-code",
    title: "Zero Code Academy",
    category: "Platforms",
    cat: "AI coding academy",
    excerpt: "Online academy that teaches building web apps with AI tools, with enrolment, a student dashboard and a ready-made website store.",
    tags: ["Next.js", "PostgreSQL", "Prisma"],
    tech: ["nextjs", "react", "tailwind", "nodejs", "express", "postgresql", "prisma", "authjs", "stripe"],
    live: true,
    role: "Team build at Rizqara",
    year: "2025",
    link: "https://zerocodeacademy.vercel.app/",
    cover: { kind: "image", src: "/work/rq-zero-code.webp" },
    overview:
      "Zero Code teaches people to build web apps, mobile apps and SaaS with AI tools. The site handles enrolment, the course curriculum, a student dashboard and a marketplace of ready-made websites.",
    features: ["Course enrolment and student dashboard", "Curriculum and pricing pages", "Website marketplace with cart", "Built-in AI help chat"],
    gallery: [],
  },
  {
    slug: "pengu",
    title: "Pengu",
    category: "SaaS",
    cat: "Student workspace & co-pilot",
    excerpt: "A student workspace for academic help, scholarships and career support, with its own AI co-pilot.",
    tags: ["Students", "Career", "AI co-pilot"],
    tech: [],
    live: true,
    role: "Team build at Rizqara",
    year: "",
    link: "https://www.pengui.tech/",
    cover: { kind: "image", src: "/work/rq-pengu.webp" },
    overview:
      "Pengu brings a student's study help, scholarship search and career tools into one workspace. Pengu Co-Pilot, its AI assistant, lives on the same site.",
    features: ["Academic services and requests", "Scholarship finder", "Pengu Co-Pilot AI assistant", "Reviews and mini games"],
    gallery: [],
  },
  {
    slug: "get-project",
    title: "Get Project",
    category: "SaaS",
    cat: "Lead-to-client outreach tool",
    excerpt: "Upload a lead list from CSV or Excel, sort companies by their website status, then send rate-limited outreach with automatic follow-ups.",
    tags: ["Lead automation", "CSV / XLSX", "Email outreach"],
    tech: [],
    live: true,
    role: "Team build at Rizqara",
    year: "2026",
    link: "https://getprojects.vercel.app/",
    cover: { kind: "image", src: "/work/rq-get-project.webp" },
    overview:
      "Get Project helps agencies and freelancers turn a raw lead file into clients: it cleans emails, groups companies (no website, weak website and more), and tracks every send and reply.",
    features: ["CSV and Excel import with email clean-up", "Automatic lead categories", "Rate-limited sending with follow-ups", "Pipeline and reply tracking"],
    gallery: [],
  },
  {
    slug: "voca",
    title: "Voca Messenger",
    category: "SaaS",
    cat: "Chat & video calling",
    excerpt: "Messaging app with email sign-up, voice notes, message editing, groups, and free audio and video calls.",
    tags: ["React", "Socket.io", "WebRTC"],
    tech: ["react", "socketio", "nodejs"],
    live: true,
    role: "Team build at Rizqara",
    year: "2025",
    link: "https://vocamessenger.vercel.app",
    cover: { kind: "image", src: "/work/rq-voca.webp" },
    overview:
      "Voca is a messenger that needs no phone number. People sign up with email, chat one-to-one or in groups, and call each other by voice or video.",
    features: ["Real-time chat and groups", "Audio and video calls", "Voice messages", "Edit sent messages"],
    gallery: [],
  },
  {
    slug: "techno-care",
    title: "Techno Care Academy",
    category: "Platforms",
    cat: "Coaching platform",
    excerpt: "Coaching platform for class 9–10 and polytechnic students, with courses, teachers, books and search.",
    tags: ["React", "Node.js", "MongoDB"],
    tech: ["react", "tailwind", "nodejs", "express", "mongodb", "vercel"],
    live: true,
    role: "Team build at Rizqara",
    year: "",
    link: "https://technocareacademy.vercel.app",
    cover: { kind: "image", src: "/work/rq-techno-care.webp" },
    overview:
      "An online home for a coaching centre: students find courses, teachers and books, sign up, and get help from a chat assistant.",
    features: ["Course, teacher and book search", "Student sign-up and login", "Bangla-first content", "Chat assistant"],
    gallery: [],
  },
  {
    slug: "velvii",
    title: "Velvii",
    category: "SaaS",
    cat: "Dating app",
    excerpt: "Swipe-based dating app: like people nearby, match when it is mutual, then chat. Visitors can try a demo deck without an account.",
    tags: ["React", "Swipe UI", "Messaging"],
    tech: ["react"],
    live: true,
    role: "Team build at Rizqara",
    year: "",
    link: "https://velvii.vercel.app",
    cover: { kind: "image", src: "/work/rq-velvii.webp" },
    overview:
      "Velvii is a dating app built around a simple loop: discover people nearby, match when the like is mutual, and say hello in Messages.",
    features: ["Swipe deck with nearby profiles", "Mutual matching", "In-app messages", "No-account demo"],
    gallery: [],
  },
  // ───────────── earlier work
  {
    slug: "h360-hospital-erp",
    title: "H360 Hospital ERP",
    category: "Hospital ERP",
    cat: "Hospital ERP · 11 modules",
    excerpt: "A hospital ERP covering OPD to HRMS, running in five hospitals. Built in Laravel with tuned Oracle queries.",
    tags: ["Laravel", "Oracle", "jQuery", "REST"],
    tech: ["laravel", "php", "oracle", "sql", "javascript", "rest-api"],
    featured: true,
    role: "Software engineer",
    year: "2023 — 2026",
    cover: { kind: "video" },
    overview:
      "H360 replaces paper and point tools with one connected hospital system. I built Laravel modules, tuned Oracle queries for billing and clinical reports, and rolled it out on-site.",
    features: [
      "11 modules: OPD, IPD, EMR, LIS, RIS, pharmacy, billing and more",
      "Fast Oracle reporting",
      "REST APIs between modules",
      "On-site rollout and staff training in five hospitals",
    ],
    gallery: [],
  },
  {
    slug: "divine-mercy-hospital",
    title: "Divine Mercy Hospital",
    category: "Websites",
    cat: "ERP-connected hospital website",
    excerpt: "Hospital website wired to the ERP for online appointments, payments and live data.",
    tags: ["Next.js", "Node.js", "ERP sync"],
    tech: ["nextjs", "react", "nodejs", "rest-api"],
    live: true,
    role: "Frontend & integration",
    year: "2024",
    link: "https://divinemercyhospital.com/home",
    cover: { kind: "image", src: "/work/divine-mercy-hospital.webp" },
    overview: "The official hospital website, connected to the hospital ERP so patients book and pay against live data.",
    features: ["Online appointments", "Online payments", "Real-time ERP sync"],
    gallery: [{ kind: "image", src: "/work/divine-mercy-hospital-2.webp" }],
  },
  {
    slug: "guardian-life-insurance",
    title: "Guardian Life Insurance",
    category: "Websites",
    cat: "Corporate website",
    excerpt: "A fast, responsive corporate website for an insurance brand.",
    tags: ["React", "Next.js"],
    tech: ["nextjs", "react"],
    live: true,
    role: "Frontend developer",
    year: "2024",
    link: "https://www.guardianlife.com.bd/",
    cover: { kind: "image", src: "/work/guardian-life.webp" },
    overview: "Built and deployed the corporate website with a focus on clean design and speed.",
    features: ["Responsive, fast pages", "Brand-aligned UI"],
    gallery: [],
  },
  {
    slug: "bikebid-realtime-auction",
    title: "BikeBid",
    category: "Open Source",
    cat: "Real-time auctions",
    excerpt: "Live bike auctions with anti-sniping, safe concurrent bids and Socket.IO scaled with Redis.",
    tags: ["Node.js", "PostgreSQL", "Redis", "Socket.IO"],
    tech: ["nodejs", "express", "postgresql", "prisma", "redis", "socketio", "react", "redux", "tailwind", "javascript"],
    featured: true,
    role: "Sole developer",
    year: "2025",
    repo: `${GH}/Real-Time-Bike-Auction-System-Backend`,
    link: "https://real-time-bike-auction-system-front.vercel.app",
    cover: { kind: "image" },
    overview: "My deep-dive into real-time systems: many people bid on one bike in the last seconds and the server stays correct.",
    features: ["Late bids extend the auction", "Idempotent bids with row locks", "Socket.IO + Redis adapter"],
    gallery: [],
  },
  {
    slug: "smartlms",
    title: "SmartLMS",
    category: "Open Source",
    cat: "University digital library",
    excerpt: "Online library with a PDF reader, membership tiers, Stripe checkout and English / Bangla.",
    tags: ["Next.js", "Postgres", "Stripe"],
    tech: ["nextjs", "react", "typescript", "postgresql", "stripe", "vercel"],
    role: "Sole developer",
    year: "2025",
    repo: `${GH}/SmartLMS`,
    link: "https://smart-lms-tawny.vercel.app",
    cover: { kind: "image", src: "/work/smartlms.webp" },
    overview: "A modern front door for a university library: students browse and read online, premium tiers unlock more titles.",
    features: ["In-app PDF reader", "Stripe membership tiers", "English and Bangla"],
    gallery: [],
  },
  {
    slug: "medicare-point",
    title: "Medicare Point",
    category: "Open Source",
    cat: "Online medicine booking",
    excerpt: "Top-ranked team project: medicine booking, prescriptions, lab tests, payments and live order updates.",
    tags: ["React", "Node.js", "MongoDB"],
    tech: ["react", "redux", "nodejs", "express", "mongodb", "javascript"],
    role: "Team lead",
    year: "2023",
    repo: `${GH}/medicare-point`,
    link: "https://medicare-point-1bbbf.web.app/",
    cover: { kind: "image", src: "/work/medicare-point.webp" },
    overview: "Built with a small team in a bootcamp final program, where it ranked among the top projects.",
    features: ["Prescription upload", "Lab-test booking", "Online payments", "Real-time order updates"],
    gallery: [],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const PROJECT_CATEGORIES = ["All", "Live", "SaaS", "Platforms", "Websites", "Hospital ERP", "Open Source"];
export const hasImage = (p: Project) => p.cover.kind === "image" && !!p.cover.src;
/** home carousel: only projects with a screenshot, strongest designs first */
const HOME_ORDER = ["gigaverse", "giga-commerce", "wp-ministry", "giga-rental-system", "vectorwiz", "gigabit-agency", "formbridge", "perth-solar-warehouse", "tts-academy", "psw-energy", "giga-sourcing", "expat-tax-abroad", "top-dentistry", "ncpho"];
const rank = (p: Project) => { const i = HOME_ORDER.indexOf(p.slug); return i < 0 ? 99 : i; };
export const HOME_PROJECTS = PROJECTS.filter(hasImage).sort((a, b) => rank(a) - rank(b));
export const projectsByTech = (slug: string) => PROJECTS.filter((p) => p.tech.includes(slug));
export const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
/** projects page: screenshots first (best designs first), the rest after */
export const PROJECTS_SORTED = [...HOME_PROJECTS, ...PROJECTS.filter((p) => !hasImage(p))];
/** every product marked live, with or without a screenshot: the one number shown across the site */
export const LIVE_COUNT = PROJECTS.filter((p) => p.live).length;
export const LIVE_PROJECTS = HOME_PROJECTS.filter((p) => p.live);

/** slider items: screenshot, title and category for the Sx carousels */
/** in-house products built at Gigabit (he confirmed these can be shown publicly) */
const GIGABIT_SLUGS = ["gigaverse", "giga-commerce", "wp-ministry", "giga-rental-system", "tts-academy", "giga-sourcing", "gigabit-agency", "expat-tax-abroad", "vectorwiz", "psw-energy", "perth-solar-warehouse", "top-dentistry", "formbridge", "ncpho"];
export const GIGABIT_LABEL = "Built at Gigabit";
export const builtAtGigabit = (p: Project) => GIGABIT_SLUGS.includes(p.slug);

/** live products built with the Rizqara team (he asked for the ones with a live link) */
const RIZQARA_SLUGS = ["rizqara-solution", "rsiclub", "rizqara-restaurant", "rizqara-shop", "zero-code", "pengu", "get-project", "voca", "techno-care", "velvii"];
export const RIZQARA_LABEL = "Built at Rizqara";
export const builtAtRizqara = (p: Project) => RIZQARA_SLUGS.includes(p.slug);
/** company a project was built at, if any */
export const builtAt = (p: Project) => (builtAtGigabit(p) ? "Gigabit" : builtAtRizqara(p) ? "Rizqara" : undefined);
export const orgLabel = (p: Project) => (builtAtGigabit(p) ? GIGABIT_LABEL : builtAtRizqara(p) ? RIZQARA_LABEL : undefined);

export const sxItems = (list: Project[]) =>
  list.map((p) => ({ key: p.slug, href: `/projects/${p.slug}`, img: p.cover.src as string, title: p.title, sub: p.cat, org: orgLabel(p) }));

/** tall full-page screenshots of the live home page (public/work/<slug>-full.webp) */
const FULL_SHOTS = ["gigaverse", "giga-commerce", "wp-ministry", "giga-rental-system", "giga-sourcing", "gigabit-agency"];
export const fullShotOf = (p: Project) => (FULL_SHOTS.includes(p.slug) ? `/work/${p.slug}-full.webp` : undefined);
