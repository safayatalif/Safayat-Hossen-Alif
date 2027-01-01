# Safayat Hossen Alif: portfolio

My personal site, live at [safayat.me](https://www.safayat.me/). It uses Next.js (App Router), React and TypeScript, with no CSS framework and no animation or icon packages. Every page is prerendered.

## Run it

You need Node 20 or newer (`.nvmrc` has the version I use).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Static files for any host, written to `./out`:

```bash
STATIC_EXPORT=1 npm run build
```

Tests check the data links, pictures, share images and search text limits. They need no packages, only Node and Python 3:

```bash
npm test
```

Vercel deploys `main`.

## Where things are

```
src/app/          pages, globals.css, scenes.css, the API routes of the robot and the contact form
src/components/   Nav, Footer, Sx (carousels), Scene (animated drawings), BotBuddy (robot), ...
src/data/         site.ts, projects.ts, tech.ts, posts.ts, meta.ts
src/content/blog/ article texts
public/           images, share pictures in og/
scripts/          tests, search text check, makers of the share pictures and the email picture
```

## Change the content

- `site.ts`: name, contact, services, process, skills, experience, education, certificates, themes.
- `projects.ts`: projects with overview, features and pictures.
- `tech.ts`: the technologies on the Tech page.
- `posts.ts`: title, search text, short answer, questions and sources of each article. The text is in `src/content/blog/<slug>.ts`, and `src/lib/article.ts` describes the format.
- `src/components/explain/`: the drawings that play inside the articles. `kit.tsx` has the parts, one file per article has its drawings, `index.tsx` lists them, and a line `::draw name` in the text places one.
- `site-url.mjs`: the site's address and the earlier ones that redirect to it.
- `meta.ts`: search titles and descriptions. Run `python3 scripts/check-seo.py` after a change.

After adding a project or an article, or changing a title, run `python3 scripts/make-og.py` (needs Pillow) to make its share picture.

`/sitemap.xml`, `/feed.xml` (articles as RSS) and `/llms.txt` (a plain map of the site for AI assistants) are built from the same data, so they follow every change by themselves. Every article and project is also there as plain Markdown, at its address with `.md` or when a tool asks for `text/markdown` (`src/lib/markdown.ts`, rewrites in `next.config.mjs`).

At the end of Vercel's production build, `scripts/indexnow.mjs` tells Bing and the other [IndexNow](https://www.indexnow.org) search engines which pages changed their words. `/indexnow.json` shows what it sent last and remembers every page, so a skipped build loses nothing. The key file in `public/` belongs to it. Google does not take part, it reads the sitemap. `public/google8ca573f37315b6c9.html` proves to Google Search Console that the site is yours, so it has to stay.

### Pictures and videos

Put the file in `public/work/` and set it as the project's `cover` or in its `gallery`:

```ts
{ kind: "image", src: "/work/h360.webp", alt: "H360 dashboard with today's admissions" }
{ kind: "video", src: "/work/h360.mp4" }
```

`alt` says what the picture shows, for screen readers and image search. A test fails when a cover has none.

A project without a `src` gets generated cover art. The profile photo is `public/safayat-hossen-alif-portrait.webp` (cut out, used in the hero, on About, under blog posts and on the share images).

### CV button

Put the PDF at `public/safayat-hossen-alif-cv.pdf`. The "Download CV" buttons on Home and Experience appear with the next build.

## Settings

All are optional. `.env.example` lists them, and on Vercel they go under Settings > Environment Variables, followed by a redeploy.

- `RESEND_API_KEY`: lets the contact form send its two emails through [Resend](https://resend.com), the message to me and a confirmation to the visitor. The texts and the design are in `src/lib/mail.ts`, the checks against misuse in `src/lib/contact.ts`. The sending domain has to be verified in Resend. Without the key the form opens the visitor's mail app.
- `GEMINI_API_KEY`: lets the robot answer with Google's Gemini through `/api/bot`, using only the facts in `src/lib/bot-knowledge.ts`. The same key lets visitors call the robot: `/api/bot/call` makes a pass for one call, and the browser talks to Gemini Live with it (`src/lib/call.ts`, what the robot knows on a call is in `src/lib/call-prompt.ts`). Google's free tier allows about 20 calls a day with the first voice model; after that the route moves on to the second one.

The robot uses the prepared answers in `src/lib/bot-answers.ts` when there is no key, when the free limit is reached, in a static export, and for visitors in the EEA, Switzerland and the UK, where Google allows only its paid tier. Give a section a `data-bot-say="..."` line and the robot says it when that section is on screen.
