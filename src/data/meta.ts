/**
 * Search titles and descriptions. Limits: 60 characters for the full title, 120 to 160 for the description.
 * `pageMeta` adds " · Safayat Hossen Alif" only when the whole title still fits. `python3 scripts/check-seo.py` checks every length.
 */
type Meta = { title: string; description: string; absolute?: boolean };

export const PAGE_META: Record<"home" | "about" | "experience" | "services" | "projects" | "tech" | "blog" | "contact", Meta> = {
  home: {
    title: "Safayat Hossen Alif, Software Engineer in Dhaka",
    description: "Software Engineer in Dhaka who builds AI agents, multi-tenant SaaS and hospital ERP. See live products, services and practical engineering articles.",
    absolute: true,
  },
  about: {
    title: "About Safayat Hossen Alif, Software Engineer",
    description: "Meet Safayat Hossen Alif, a Software Engineer at Gigabit in Dhaka who builds AI agents, SaaS products and hospital ERP, and how those projects are run.",
    absolute: true,
  },
  experience: {
    title: "Software Engineer Experience",
    description: "The career of Safayat Hossen Alif: hospital ERP rollouts and development at Nextgen Innovation, then product delivery at Gigabit, plus education.",
  },
  services: {
    title: "AI, SaaS and Web Development Services",
    description: "AI agents, workflow automation, multi-tenant SaaS, custom ERP, WordPress migration, APIs and DevOps, with links to projects that show the work.",
  },
  projects: {
    title: "Projects: SaaS, AI and ERP Work",
    description: "Browse live SaaS products, customer portals, websites, hospital ERP and open-source projects by Safayat Hossen Alif, with roles, features and stack.",
  },
  tech: {
    title: "Tech Stack: Next.js, NestJS, AI",
    description: "The languages, frameworks, databases, DevOps and AI tools Safayat Hossen Alif works with, from Next.js, NestJS and Laravel to PostgreSQL and Redis.",
  },
  blog: {
    title: "Engineering Blog: AI Agents, SaaS",
    description: "Practical engineering articles on AI agents, evals, MCP, Next.js, multi-tenant SaaS, real-time systems and Oracle tuning, with code and sources.",
  },
  contact: {
    title: "Contact for Software Projects",
    description: "Contact Safayat Hossen Alif, a Software Engineer in Dhaka working worldwide, about AI agents, SaaS products, ERP systems or web development.",
  },
};

export const PROJECT_META: Record<string, Meta> = {
  gigaverse: { title: "Gigaverse: Venture Studio Website", description: "Gigaverse is a venture studio website with product pages for each company it builds and an email-signature generator. Built with Next.js and TypeScript." },
  "giga-commerce": { title: "GigaCommerce: AI Commerce Agency Site", description: "GigaCommerce helps Shopify and Amazon stores sell inside AI assistants, with a live brand-agent demo, in-chat checkout and a free readiness score." },
  "wp-ministry": { title: "WP Ministry: WordPress Care & Fixes", description: "WP Ministry offers WordPress care plans, emergency fixes, error guides and free tools. See the SEO guides, tools and structured data behind it." },
  "giga-rental-system": { title: "Giga Rental System: Rental Booking SaaS", description: "Multi-tenant booking SaaS for party and inflatable rental companies: branded storefronts, live availability, contracts, payments and delivery zones." },
  "tts-academy": { title: "TTS Academy: Online Course Platform", description: "TTS Academy is an online course platform with a catalog, secure checkout, lessons, quizzes and PDF certificates, tested end to end with Playwright." },
  "giga-sourcing": { title: "Giga Sourcing: Apparel Sourcing Portal", description: "A buyer portal and operations app for an apparel buying house, with quotes, order tracking, server-made tech-pack PDFs and a site in five languages." },
  "gigabit-agency": { title: "Gigabit: Software Agency Website", description: "The website of a software and AI-agent studio, with client stories, click-to-play video case studies and an email-signature generator for the team." },
  "expat-tax-abroad": { title: "Expat Tax Abroad: Tax Service Site", description: "A website for a US expat tax service with an admin dashboard for form submissions, editable email templates, an email log and self-hosted deploys." },
  vectorwiz: { title: "VectorWiz: Vector Conversion SaaS", description: "VectorWiz turns uploaded artwork into hand-drawn vector files. One Next.js app runs orders, Stripe subscriptions, credits and a designer workspace." },
  "psw-energy": { title: "PSW Energy: Solar Customer Portal", description: "A website and customer portal for a solar and battery installer in Perth, with an installation timeline, documents, support tickets and live updates." },
  "perth-solar-warehouse": { title: "Perth Solar Warehouse: Site Rebuild", description: "A full rebuild of a solar retailer's website in Western Australia, with an editable CMS on every page, lead forms, structured data and fast pages." },
  "top-dentistry": { title: "Top Dentistry: Global Dental Platform", description: "A dental platform for the US, UK and Australia with localized sites, find-a-dentist search, growth tools for practices and a background worker." },
  formbridge: { title: "FormBridge: US Company Formation & AI", description: "FormBridge helps founders form a US company, while auditable AI agents prepare bookkeeping, tax and compliance work and log every step for review." },
  ncpho: { title: "NCPHO: Public Health Records Hub", description: "A public hub for healthcare records and complaints, with case tracking, dashboards for admins, journalists and providers, and row-level security." },
  "rizqara-solution": { title: "RizQara Solution: POS for Retail", description: "RizQara Solution is a point-of-sale and retail app for shops, with quick counter checkout, product and stock tracking, sales overview and staff login." },
  rsiclub: { title: "RizQara Science & Innovation Club", description: "The website and member portal of a student science and innovation club, with programs, projects, events, achievements, a gallery and online sign-up." },
  "rizqara-restaurant": { title: "Rizqara Restaurant: Online Ordering", description: "A restaurant website where guests browse the menu by category, fill a cart, reserve a table, ask about catering and find opening hours and location." },
  "rizqara-shop": { title: "RizQara Shop: Handmade Gifts Store", description: "A Bangla-first online shop for handmade gifts, clay art and custom sketches, with search by photo, wishlist, cart and order tracking by invoice." },
  "zero-code": { title: "Zero Code Academy: AI Coding Courses", description: "An online academy that teaches people to build web apps with AI tools, with enrollment, curriculum, a student dashboard and a website marketplace." },
  pengu: { title: "Pengu: Student Workspace & AI Co-Pilot", description: "Pengu brings study help, scholarship search and career support into one student workspace, with its own AI assistant, reviews and mini games." },
  "get-project": { title: "Get Project: Lead Outreach Tool", description: "Get Project turns a CSV or Excel lead list into clients: it cleans emails, sorts companies, sends rate-limited outreach and tracks every reply." },
  voca: { title: "Voca Messenger: Chat & Video Calls", description: "Voca is a messenger that needs no phone number. Sign up by email, chat one-to-one or in groups, send voice notes and make audio and video calls." },
  "techno-care": { title: "Techno Care Academy: Coaching Site", description: "A Bangla-first coaching platform for class 9-10 and polytechnic students, with course, teacher and book search, student login and a chat assistant." },
  velvii: { title: "Velvii: Swipe-Based Dating App", description: "Velvii is a swipe-based dating app: discover people nearby, match when the like is mutual and chat in the app. Visitors can try a demo deck first." },
  "h360-hospital-erp": { title: "H360 Hospital ERP: 11 Modules", description: "H360 is a hospital ERP with 11 modules from OPD to HRMS, used in five hospitals. Built with Laravel, REST APIs and tuned Oracle queries for reports." },
  "divine-mercy-hospital": { title: "Divine Mercy Hospital Website", description: "The official hospital website, connected to the hospital ERP in real time, so patients can book appointments and pay online against live data." },
  "guardian-life-insurance": { title: "Guardian Life Insurance Website", description: "A fast and responsive corporate website for an insurance brand, built and deployed with React and Next.js and a clean interface that fits the brand." },
  "bikebid-realtime-auction": { title: "BikeBid: Real-Time Auction System", description: "An open-source live bike auction with anti-sniping, idempotent bids protected by row locks, and Socket.IO events shared between servers with Redis." },
  smartlms: { title: "SmartLMS: University Digital Library", description: "A digital library for university students with an in-app PDF reader, Stripe membership tiers that unlock more titles, and English and Bangla support." },
  "medicare-point": { title: "Medicare Point: Online Medicine App", description: "A team project for booking medicine online, with prescription upload, lab-test booking, payments and live order updates. A top-ranked bootcamp final." },
};
