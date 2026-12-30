import { OLD_HOSTS, SITE_URL } from "./src/data/site-url.mjs";

const isStatic = !!process.env.STATIC_EXPORT;

// Projects taken off the site: their old addresses open the Projects page.
const REMOVED_PROJECTS = ["ncpho", "tts-academy", "expat-tax-abroad"];

const ASKS_MARKDOWN = [{ type: "header", key: "accept", value: ".*text/markdown.*" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Server routes are named `route.api.ts`. A static export can't run them, so it leaves that ending out
  // and the robot answers from its prepared answers instead.
  pageExtensions: [...(isStatic ? [] : ["api.ts"]), "tsx", "ts", "jsx", "js"],
  // `STATIC_EXPORT=1 npm run build` writes a fully static site to ./out (for any static host)
  ...(isStatic ? { output: "export", images: { unoptimized: true } } : {
    // Articles and projects are also there as plain Markdown: at the same address with .md, or when a tool asks for it.
    // They come before the pages, because the pages are ready-made files that would answer first.
    rewrites: async () => ({
      beforeFiles: [
        { source: "/:kind(blog|projects)/:slug([\\w-]+)\\.md", destination: "/md/:kind/:slug" },
        { source: "/:kind(blog|projects)/:slug([\\w-]+)", has: ASKS_MARKDOWN, destination: "/md/:kind/:slug" },
        { source: "/", has: ASKS_MARKDOWN, destination: "/llms.txt" },
      ],
    }),
    redirects: async () => [
      // only these exact hosts, so previews, localhost and the main address never redirect
      ...OLD_HOSTS.map((host) => ({
        source: "/:path*",
        has: [{ type: "host", value: host.replaceAll(".", "\\.") }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      })),
      ...REMOVED_PROJECTS.map((slug) => ({ source: `/projects/${slug}`, destination: "/projects", permanent: true })),
    ],
  }),
};

export default nextConfig;
