# Safayat Hossen Alif — Portfolio

A premium, animated, multi-theme portfolio for a Lead Software Engineer, built with **Next.js (App Router)** and **TypeScript**.

Live sections: Home, About, Services, Projects (+ case-study detail pages), Tech (+ a detail page per technology), Blog (+ article detail pages), and Contact.

---

## ✨ Features

- **5 light color themes** (Mint · Sage · Peach · Butter · Sky) with an icon switcher in the nav & footer. The choice is saved to `localStorage` and applied before paint (no flash).
- **Animated tech backgrounds** — floating code glyphs and technology icons (laptop, mouse, keyboard, terminal, server, chip, database, git, cloud…).
- **Dynamic project slider** (Embla Carousel) with autoplay, prev/next, synced dots, and a counter.
- **Scroll-reveal animations** on every section (IntersectionObserver), plus a marquee tech band, animated work-process timeline, and hover micro-interactions.
- **Content-driven** Projects & Blog with dynamic detail routes.
- **Image + video placeholders** everywhere — drop in your real media without touching layout (see below).
- **3D hero scene** (three.js): an extruded Arabic ا (Alif) mark, orbit rings and a particle field that follow the active theme, pause off-screen and fall back to a still frame with `prefers-reduced-motion`.
- **Tech page** — `/tech` with a rotating 3D tech sphere, logo carousels and short cards for each technology.
- **Work showcase** — live products with their URLs and screenshots, plus earlier projects, filterable by category.
- Fully **responsive** (desktop / tablet / mobile) with a mobile menu, and `prefers-reduced-motion` support.

---

## 🧰 Tech stack

- Next.js `16.4.5` (App Router) · React `19.3.1` · TypeScript `7`
- Embla Carousel (project slider)
- three.js (hero 3D scene, loaded lazily on the client)
- Self-contained inline SVG icons (no icon dependency)
- Pure CSS design system with CSS variables (`src/app/globals.css`) — no CSS framework
- Target runtime: **Node 26** (works on Node ≥ 20; see `.nvmrc`)

---

## 🚀 Getting started

```bash
# use Node 26 (or ≥ 20)
nvm use            # reads .nvmrc

npm install
npm run dev        # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

Static export (any static host):

```bash
STATIC_EXPORT=1 npm run build   # writes ./out
```

### Contact form

To get every message by email, create a free access key at [web3forms.com](https://web3forms.com) with the inbox that should receive them, and set it as `NEXT_PUBLIC_WEB3FORMS_KEY` (see `.env.example`; on Vercel add it under Settings > Environment Variables, then redeploy). You can use `NEXT_PUBLIC_FORM_ENDPOINT` instead for any service that accepts JSON. With neither set, the form opens the visitor's mail app addressed to `SITE.email`.

### The robot's chat

The robot (`BotBuddy.tsx`, `BotChat.tsx`) answers visitors from the site's own data files (`src/lib/bot-knowledge.ts`). Set `GEMINI_API_KEY` on the host (Vercel > Settings > Environment Variables, then redeploy) to answer with Google's Gemini through `/api/bot`. With no key, over the free limit, in a static export, or for visitors in the EEA, Switzerland and the UK (Google allows only its paid tier there), it uses the prepared answers in `src/lib/bot-answers.ts`. Give any section a `data-bot-say="…"` line and the robot says it when the section is on screen.

---

## 🖼 Swapping the image / video placeholders

Media is defined as data, so you never edit layout code. A media item looks like:

```ts
{ kind: "image" }                       // → shows an "Image" placeholder
{ kind: "video" }                       // → shows a "Video" placeholder with a play button
{ kind: "image", src: "/work/h360.png" } // → renders your real image
{ kind: "video", src: "/work/h360.mp4" } // → renders your real looping video
```

1. Put your files in `public/` (e.g. `public/work/h360.png`, `public/work/h360.mp4`).
2. Add the `src` to the matching item in:
   - `src/data/projects.ts` — each project's `cover` and `gallery`
3. Done — the placeholder is replaced automatically.

Your profile photos live at `public/profile-hero.webp` (hero cutout) and `public/profile-about-cut.webp` (About).

---

## ✏️ Editing content

All real content lives in `src/data/`:

- `site.ts` — name, contact, socials, stats, services, process, skills, experience, education, certifications, themes.
- `projects.ts` — projects + case-study content (overview, features, architecture, gallery, info). Projects without a real `cover.src` show generated 3D cover art; add screenshots any time.
- `tech.ts` — every technology and its detail page content.
- `posts.ts` — blog post facts (search title, description, short answer, questions, sources). The text is in `src/content/blog/<slug>.ts`, format in `src/lib/article.ts`.
- `meta.ts` — search titles and descriptions for every page and project. Run `python3 scripts/check-seo.py` after a change.

Nav/footer, colors, type scale and spacing are in `src/app/globals.css` (`:root` theme tokens at the top).

---

## 📨 Wiring the contact form

`src/components/ContactForm.tsx` currently shows a success state on submit. To actually receive messages, connect `onSubmit` to:

- a Next.js Route Handler at `src/app/api/contact/route.ts`, or
- a service like Resend / Formspree / EmailJS.

---

## 📁 Structure

```
src/
  app/            # routes (home, about, services, projects, blog, contact, [slug] details)
  components/     # Nav, Footer, ProjectSlider, Media, Reveal, TechBackground, icons, …
  data/           # site.ts, projects.ts, posts.ts  ← edit content here
public/           # images, favicon
```

---

## 🚢 Deploy

Deploys as-is to **Vercel** (recommended) or any Node host:

```bash
vercel          # or: npm run build && npm run start
```

---

© 2026 Safayat Hossen Alif. Built with Next.js.
