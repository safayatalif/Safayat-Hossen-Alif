# Safayat Hossen Alif: portfolio

My personal site, live at [safayat-hossen-alif-5hcm.vercel.app](https://safayat-hossen-alif-5hcm.vercel.app/). Built with **Next.js (App Router)**, **React** and **TypeScript**. Every page is prerendered.

Pages: Home, About, Experience, Services, Projects (one page each), Tech, Blog (one page each) and Contact.

## What is inside

- **Five colour themes** with a switcher in the menu and the footer. The choice is saved and applied before the first paint.
- **Own CSS design system** in `src/app/globals.css` and `scenes.css`. No CSS framework, no animation or icon packages. The 3D and service scenes are plain CSS and SVG.
- **Three project carousels** (stair, fan and curved wall) with a pause button, swipe and keyboard support.
- **Content as data**: projects, services, articles and search texts live in `src/data` and `src/content`.
- **Search and sharing**: title, description, canonical link, share picture and structured data on every page, plus a sitemap.
- **A robot guide** that answers questions about my work.
- Works without scripts, and follows `prefers-reduced-motion`.

## Tests

```bash
npm test   # checks data links, pictures, share images and search text limits
```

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
- `projects.ts` — projects + case-study content (overview, features, gallery). Projects without a real `cover.src` show generated 3D cover art; add screenshots any time.
- `tech.ts` — every technology and its detail page content.
- `posts.ts` — blog post facts (search title, description, short answer, questions, sources). The text is in `src/content/blog/<slug>.ts`, format in `src/lib/article.ts`.
- `meta.ts` — search titles and descriptions for every page and project. Run `python3 scripts/check-seo.py` after a change.

Nav/footer, colors, type scale and spacing are in `src/app/globals.css` (`:root` theme tokens at the top).

---

## 📄 CV button

Put the PDF at `public/safayat-hossen-alif-cv.pdf`. The "Download CV" buttons on Home and Experience appear with the next build.

---

## 📁 Structure

```
src/
  app/            # routes (home, about, services, projects, blog, contact, [slug] details)
  components/     # Nav, Footer, Sx (carousels), Scene, Media, Reveal, icons, …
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
