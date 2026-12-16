import type { ReactNode } from "react";

/**
 * Simplified brand marks for each technology: brand colour + a small drawn mark.
 * Drop official SVGs into /public/tech/<slug>.svg later and set `src` below to use them instead.
 */
type Mark = { bg: string; fg: string; text?: string; glyph?: ReactNode; src?: string };

const atom = (
  <g fill="none" stroke="currentColor" strokeWidth="1.3">
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
  </g>
);
const hex = (inner: ReactNode) => (
  <g>
    <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    {inner}
  </g>
);
const label = (t: string, size = 8.5) => (
  <text x="12" y="12.2" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize={size} fill="currentColor">{t}</text>
);

export const MARKS: Record<string, Mark> = {
  typescript: { bg: "#3178C6", fg: "#fff", glyph: <text x="20.5" y="20" textAnchor="end" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="10" fill="currentColor">TS</text> },
  javascript: { bg: "#F7DF1E", fg: "#1b1b1b", glyph: <text x="20.5" y="20" textAnchor="end" fontFamily="Inter, Arial, sans-serif" fontWeight="800" fontSize="10" fill="currentColor">JS</text> },
  php: { bg: "#777BB4", fg: "#fff", glyph: <g><ellipse cx="12" cy="12" rx="10.5" ry="6" fill="none" stroke="currentColor" strokeWidth="1.3" />{label("php", 7.5)}</g> },
  sql: { bg: "#2F6F8F", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="6" rx="7" ry="2.6" /><path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" /></g> },
  react: { bg: "#20232A", fg: "#61DAFB", glyph: atom },
  nextjs: { bg: "#000", fg: "#fff", glyph: <g><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M9 16.5V7.5l7.5 10.5M15 7.5v6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></g> },
  tailwind: { bg: "#0F172A", fg: "#38BDF8", glyph: <path d="M6.5 10.5c1-3 3-4.5 6-4.5 4.5 0 5 3.4 7.3 4 1.4.3 2.7-.3 3.7-1.5-1 3-3 4.5-6 4.5-4.5 0-5-3.4-7.3-4-1.4-.3-2.7.3-3.7 1.5zM1 17c1-3 3-4.5 6-4.5 4.5 0 5 3.4 7.3 4 1.4.3 2.7-.3 3.7-1.5-1 3-3 4.5-6 4.5-4.5 0-5-3.4-7.3-4-1.4-.3-2.7.3-3.7 1.5z" fill="currentColor" transform="translate(-.5 -1.5)" /> },
  redux: { bg: "#764ABC", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M15.5 16.5c1.8-3.6 1.5-8-1.8-9.8" /><path d="M8.5 17.8c3.8 2.4 8.8 1.5 10.7-1.6" /><path d="M9.6 5.6C5.5 6 3.2 10.4 5.3 14" /><circle cx="15.3" cy="16.9" r="1.3" fill="currentColor" /><circle cx="7.8" cy="17.5" r="1.3" fill="currentColor" /><circle cx="11" cy="5.6" r="1.3" fill="currentColor" /></g> },
  threejs: { bg: "#111", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"><path d="M4 20L8 3l13 4.5z" /><path d="M6 11.5l8.3 4.3M8 3l6.3 12.8M14.5 5.8L12.7 11.5" /></g> },
  nestjs: { bg: "#E0234E", fg: "#fff", glyph: hex(label("Ne", 7.5)) },
  nodejs: { bg: "#3C873A", fg: "#fff", glyph: hex(label("JS", 7)) },
  express: { bg: "#222", fg: "#fff", glyph: label("ex", 10) },
  laravel: { bg: "#FF2D20", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M3.5 5.5l4-2.2 4 2.2v9.2l4 2.3 4-2.3v-4.5l-4-2.2-4 2.2" /><path d="M3.5 5.5v9.3l8 4.6 4-2.3M7.5 3.3v9.2l4 2.2M15.5 8v4.5l4 2.2" /></g> },
  "rest-api": { bg: "#1F6F5B", fg: "#fff", glyph: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /> },
  postgresql: { bg: "#336791", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.5c-1.4 0-2.2-1.3-2.2-3.8v-2.5c-2.8-.2-5.6-2.5-5.6-7 0-2.6 1.7-4.2 4-4.2 1.6 0 2.8.6 3.8 1.6 1-.9 2.3-1.4 3.6-1.3 3 0 4.7 2.3 4.4 5.7-.3 3.8-2.4 6.8-4.6 7.5v1.6c0 1.6-1.2 2.4-3.4 2.4z" /><path d="M14.8 10.5c.1-1.2.7-2.2 1.6-2.8" /><circle cx="9.3" cy="8.5" r=".8" fill="currentColor" stroke="none" /></g> },
  oracle: { bg: "#C74634", fg: "#fff", glyph: <rect x="3" y="7.5" width="18" height="9" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" /> },
  mysql: { bg: "#00758F", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18c2.5-.5 4.6-2 6-4.5 1.6-2.8 2.3-6.3 5.8-7.8 2-.8 4.7-.4 6.2 1.3" /><path d="M17.3 5.3c.9 2.6 2.4 4.3 4.2 5.4" /><circle cx="16.2" cy="8.4" r=".7" fill="currentColor" stroke="none" /></g> },
  mongodb: { bg: "#001E2B", fg: "#00ED64", glyph: <path d="M12 2.5c2.9 3.5 5.5 6.8 5.5 10.6 0 3.7-2.4 6.2-5 7.2l-.5 2.2-.5-2.2c-2.6-1-5-3.5-5-7.2 0-3.8 2.6-7.1 5.5-10.6zM12 6v15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /> },
  supabase: { bg: "#1C1C1C", fg: "#3ECF8E", glyph: <path d="M13.2 2.5L4.5 13.6c-.5.6 0 1.4.7 1.4h6.6l-.9 6.5c-.1.6.7.9 1 .4l8.7-11.1c.5-.6 0-1.4-.7-1.4h-6.6l.9-6.5c.1-.6-.7-.9-1-.4z" fill="currentColor" /> },
  prisma: { bg: "#2D3748", fg: "#fff", glyph: <path d="M5 17.6L12.4 2.6l6.9 15.6-9.4 3.2zM12.4 2.6L9.9 21.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /> },
  drizzle: { bg: "#1A1A1A", fg: "#C5F74F", glyph: <g fill="currentColor"><rect x="4" y="6" width="3" height="9" rx="1.5" transform="rotate(30 5.5 10.5)" /><rect x="9.3" y="9" width="3" height="9" rx="1.5" transform="rotate(30 10.8 13.5)" /><rect x="13" y="6" width="3" height="9" rx="1.5" transform="rotate(30 14.5 10.5)" /><rect x="18.3" y="9" width="3" height="9" rx="1.5" transform="rotate(30 19.8 13.5)" /></g> },
  elasticsearch: { bg: "#0B1628", fg: "#FEC514", glyph: <g fill="none" strokeWidth="2.6" strokeLinecap="round"><path d="M4.5 8.5h15" stroke="#FEC514" /><path d="M3.8 12h16.4" stroke="#00BFB3" /><path d="M4.5 15.5h15" stroke="#1BA9F5" /></g> },
  redis: { bg: "#DC382D", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M3 9l9-3.5L21 9l-9 3.5z" /><path d="M3 12.5l9 3.5 9-3.5M3 16l9 3.5 9-3.5" /></g> },
  bullmq: { bg: "#E8432F", fg: "#fff", glyph: <g fill="currentColor"><rect x="3.5" y="6" width="4" height="12" rx="1" /><rect x="10" y="6" width="4" height="12" rx="1" opacity=".8" /><rect x="16.5" y="6" width="4" height="12" rx="1" opacity=".6" /></g> },
  socketio: { bg: "#010101", fg: "#fff", glyph: <g><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M13.5 5l-6 8h4l-1 6 6-8h-4z" fill="currentColor" /></g> },
  docker: { bg: "#1D63ED", fg: "#fff", glyph: <g fill="currentColor"><rect x="4" y="10" width="3" height="2.6" /><rect x="7.6" y="10" width="3" height="2.6" /><rect x="11.2" y="10" width="3" height="2.6" /><rect x="7.6" y="6.8" width="3" height="2.6" /><rect x="11.2" y="6.8" width="3" height="2.6" /><rect x="11.2" y="3.6" width="3" height="2.6" /><rect x="14.8" y="10" width="3" height="2.6" /><path d="M2.5 13.6h18.3c.6-1 1.6-1.5 2.7-1.3-1 2.2-2.8 3.1-4.2 3.2-1.7 3.7-5.3 5.5-9.4 5.5-4.4 0-7-3-7.4-7.4z" /></g> },
  dokploy: { bg: "#18181B", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 14.5c4 .5 6-1.5 7.5-5 1.5 3.5 3.5 5.5 7.5 5" /><path d="M3 18h18" /><circle cx="12" cy="6" r="1.6" /></g> },
  vercel: { bg: "#000", fg: "#fff", glyph: <path d="M12 4.5l9 15.5H3z" fill="currentColor" /> },
  turborepo: { bg: "#0B0B0B", fg: "#FF1E56", glyph: <g fill="none" strokeWidth="2.4"><circle cx="12" cy="12" r="4.2" stroke="#fff" /><path d="M12 3.2a8.8 8.8 0 11-8.4 6.2" stroke="currentColor" strokeLinecap="round" /></g> },
  github: { bg: "#181717", fg: "#fff", glyph: <path fill="currentColor" d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1.1 1.5 1.1.9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5 4-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2z" /> },
  stripe: { bg: "#635BFF", fg: "#fff", glyph: <path d="M13.2 9.4c-1.4-.5-2.2-.9-2.2-1.5 0-.5.4-.8 1.2-.8 1.4 0 2.8.5 3.8 1V4.7c-1.1-.4-2.3-.7-3.8-.7-3.1 0-5.2 1.6-5.2 4.3 0 4.2 5.8 3.5 5.8 5.3 0 .6-.5.9-1.4.9-1.3 0-3-.5-4.3-1.3v3.5c1.5.6 3 .9 4.3.9 3.2 0 5.4-1.6 5.4-4.3 0-4.5-5.8-3.7-5.8-5.4" fill="currentColor" transform="translate(0 1.5)" /> },
  authjs: { bg: "#7C3AED", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M12 2.8l7.5 3v5.4c0 4.8-3.2 8.6-7.5 10-4.3-1.4-7.5-5.2-7.5-10V5.8z" /><circle cx="12" cy="11" r="2" /><path d="M12 13v3.5" strokeLinecap="round" /></g> },
  resend: { bg: "#000", fg: "#fff", glyph: <path d="M7 4.5h6c3 0 5 1.8 5 4.5 0 2.2-1.4 3.8-3.6 4.3L19 19.5h-4l-4-5.8H10.5v5.8H7zm3.5 3v3.4h2.4c1.2 0 2-.7 2-1.7s-.8-1.7-2-1.7z" fill="currentColor" /> },
  zod: { bg: "#274D82", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M6.5 4.5h11l3.5 4-9 11-9-11z" /><path d="M8 9h8l-8 6h8" strokeLinecap="round" /></g> },
  playwright: { bg: "#2EAD33", fg: "#fff", glyph: <g fill="currentColor"><path d="M4 8.5c2.5-1.8 5.3-2.2 8-1.2l-1.8 9.2c-3-.4-5.4-2.2-6.6-4.8z" /><path d="M20 8.5c-2.5-1.8-5.3-2.2-8-1.2l1.8 9.2c3-.4 5.4-2.2 6.6-4.8z" opacity=".7" /></g> },
  sentry: { bg: "#362D59", fg: "#fff", glyph: <path d="M13.6 4.6a1.8 1.8 0 00-3.2 0L3.6 16.4a1.8 1.8 0 001.6 2.7h2.6a6.7 6.7 0 00-3.4-5.2M7 11.6a10.2 10.2 0 015.6 7.5h3.3A13.6 13.6 0 008.8 8.6M10.3 6.6a16.8 16.8 0 018.9 12.5h-.2 1.8a1.8 1.8 0 001.6-2.7L19 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> },
  paypal: { bg: "#003087", fg: "#fff", glyph: <g fill="currentColor"><path d="M8.2 20H5.4l2.4-15h5.3c3.3 0 4.8 1.7 4.3 4.5-.5 3.1-2.6 4.6-5.7 4.6H9.4z" /><path d="M10.6 21.5l.9-5.5h2c3 0 5-1.5 5.5-4.4.2-1.1.1-2-.3-2.6" fill="none" stroke="#009CDE" strokeWidth="1.6" /></g> },
  "claude-code": { bg: "#D97757", fg: "#fff", glyph: <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round"><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18" /><path d="M12 3.5v17" transform="rotate(22.5 12 12)" /><path d="M12 3.5v17" transform="rotate(-22.5 12 12)" /></g> },
  cursor: { bg: "#0B0B0B", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z" /><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2" /><path d="M12 12l8-4.6-3 9.2z" fill="currentColor" /></g> },
  copilot: { bg: "#000", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M4 12.5c0-4.5 3.6-7.5 8-7.5s8 3 8 7.5v3.2c0 1.5-3.6 3.3-8 3.3s-8-1.8-8-3.3z" /><rect x="6.3" y="9" width="4.6" height="3.8" rx="1.6" /><rect x="13.1" y="9" width="4.6" height="3.8" rx="1.6" /><path d="M10 15.6v1.3M14 15.6v1.3" strokeLinecap="round" /></g> },
  antigravity: { bg: "#fff", fg: "#1A73E8", glyph: <g fill="none" strokeWidth="2.8" strokeLinecap="round"><path d="M4.5 19.5C6 13 8.6 5 12 5s6 8 7.5 14.5" stroke="#4285F4" /><path d="M4.5 19.5C6 13 8.6 5 12 5" stroke="#EA4335" /><path d="M12 5c1.6 0 3 1.8 4.2 4.4" stroke="#FBBC04" /><path d="M17.3 12.6c.9 2.2 1.6 4.6 2.2 6.9" stroke="#34A853" /></g> },
  windsurf: { bg: "#0B100F", fg: "#58E5BB", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M3.5 9c3.5-3 6.5 1 10-2s4.5-1 7 .5" /><path d="M3.5 13.5c3.5-3 6.5 1 10-2s4.5-1 7 .5" /><path d="M3.5 18c3.5-3 6.5 1 10-2s4.5-1 7 .5" /></g> },
  codex: { bg: "#000", fg: "#fff", glyph: <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3.5" /><path d="M7.5 10l2.5 2-2.5 2M12 14.5h4.5" /></g> },
  "gemini-cli": { bg: "#131314", fg: "#8AB4F8", glyph: <path d="M12 2.8c.6 4.9 4.3 8.6 9.2 9.2-4.9.6-8.6 4.3-9.2 9.2-.6-4.9-4.3-8.6-9.2-9.2 4.9-.6 8.6-4.3 9.2-9.2z" fill="currentColor" /> },
  "ai-workflows": { bg: "#D97757", fg: "#fff", glyph: <g fill="currentColor"><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z" /><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" /></g> },
};

export function TechLogo({ slug, name, size }: { slug: string; name: string; size?: number }) {
  const m = MARKS[slug];
  const style = size ? { width: size, height: size } : undefined;
  if (!m) {
    return (
      <span className="tlogo" style={{ ...style, background: "var(--dark)", color: "var(--onDark)" }} aria-hidden>
        <svg viewBox="0 0 24 24">{label(name.slice(0, 2), 9)}</svg>
      </span>
    );
  }
  return (
    <span className="tlogo" style={{ ...style, background: m.bg, color: m.fg }} aria-hidden>
      {m.src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={m.src} alt="" />
      ) : (
        <svg viewBox="0 0 24 24">{m.glyph ?? (m.text ? label(m.text) : null)}</svg>
      )}
    </span>
  );
}
