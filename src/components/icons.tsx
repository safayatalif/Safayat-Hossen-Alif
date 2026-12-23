import type { SVGProps } from "react";

export type IconName =
  | "code" | "laptop" | "mouse" | "keyboard" | "terminal" | "server" | "cpu"
  | "cloud" | "gitBranch" | "database" | "cursor" | "monitor" | "boxes"
  | "sparkles" | "zap" | "search" | "layout" | "check" | "rocket" | "shield"
  | "building" | "user" | "arrowUpRight" | "arrowRight" | "chevronLeft"
  | "chevronRight" | "mail" | "phone" | "mapPin" | "menu" | "x" | "leaf"
  | "mountain" | "sun" | "cloudTheme" | "grad" | "award" | "send" | "image"
  | "video" | "play" | "pause" | "star" | "github" | "linkedin" | "link" | "externalLink" | "globe" | "volume" | "volumeOff";

const S = (props: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});
const F = (props: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
  ...props,
});

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case "code": return <svg {...S(props)}><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></svg>;
    case "laptop": return <svg {...S(props)}><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M2 20h20" /></svg>;
    case "mouse": return <svg {...S(props)}><rect x="7" y="3" width="10" height="18" rx="5" /><path d="M12 7v3" /></svg>;
    case "keyboard": return <svg {...S(props)}><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></svg>;
    case "terminal": return <svg {...S(props)}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9l3 3-3 3M13 15h4" /></svg>;
    case "server": return <svg {...S(props)}><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" /></svg>;
    case "cpu": return <svg {...S(props)}><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="10" y="10" width="4" height="4" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></svg>;
    case "cloud": return <svg {...S(props)}><path d="M7 18a4 4 0 010-8 5 5 0 019.5-1.5A3.5 3.5 0 0117 18z" /></svg>;
    case "gitBranch": return <svg {...S(props)}><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="12" r="3" /><path d="M6 9v6M9 18h3a3 3 0 003-3V9" /></svg>;
    case "database": return <svg {...S(props)}><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.6 3.6 3 8 3s8-1.4 8-3V6M4 12c0 1.6 3.6 3 8 3s8-1.4 8-3" /></svg>;
    case "cursor": return <svg {...S(props)}><path d="M4 2l16 7-7 2-2 7z" /></svg>;
    case "monitor": return <svg {...S(props)}><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 20h8M12 17v3" /></svg>;
    case "boxes": return <svg {...S(props)}><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" /></svg>;
    case "sparkles": return <svg {...S(props)}><path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z" /><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" /></svg>;
    case "zap": return <svg {...S(props)}><path d="M13 2L3 14h7l-1 8 11-14h-7l1-6z" /></svg>;
    case "search": return <svg {...S(props)}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>;
    case "layout": return <svg {...S(props)}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>;
    case "check": return <svg {...S(props)}><path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></svg>;
    case "rocket": return <svg {...S(props)}><path d="M4.5 16.5L3 22l5.5-1.5M13 2l9 9-7 7-9-9z" /><path d="M14 7l3 3" /></svg>;
    case "shield": return <svg {...S(props)}><path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1" /></svg>;
    case "building": return <svg {...S(props)}><path d="M3 21h18M5 21V7l8-4 8 4v14" /><path d="M9 21v-6h6v6" /></svg>;
    case "user": return <svg {...S(props)}><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0112 0v1" /></svg>;
    case "arrowUpRight": return <svg {...S(props)}><path d="M7 17L17 7M8 7h9v9" /></svg>;
    case "arrowRight": return <svg {...S(props)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case "chevronLeft": return <svg {...S(props)}><path d="M15 6l-6 6 6 6" /></svg>;
    case "chevronRight": return <svg {...S(props)}><path d="M9 6l6 6-6 6" /></svg>;
    case "mail": return <svg {...S(props)}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 6 10-6" /></svg>;
    case "phone": return <svg {...S(props)}><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.4 2.1L8.1 9.9a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.9.3 1.9.6 2.9.7a2 2 0 011.7 2z" /></svg>;
    case "mapPin": return <svg {...S(props)}><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "menu": return <svg {...S(props)}><path d="M3 6h18M3 12h18M3 18h18" /></svg>;
    case "x": return <svg {...S(props)}><path d="M6 6l12 12M18 6L6 18" /></svg>;
    case "leaf": return <svg {...S(props)}><path d="M11 20A7 7 0 019 6a7 7 0 0111 6c0 1-.2 2-.5 2.8M11 20c0-4 2-7 5-9M11 20v2" /></svg>;
    case "mountain": return <svg {...S(props)}><path d="M3 20l6-8 4 5 3-4 5 7z" /><circle cx="7" cy="7" r="2" /></svg>;
    case "sun": return <svg {...S(props)}><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></svg>;
    case "cloudTheme": return <svg {...S(props)}><path d="M7 18a4 4 0 010-8 5 5 0 019.5-1.5A3.5 3.5 0 0117 18z" /></svg>;
    case "grad": return <svg {...S(props)}><path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1 3 3 6 3s6-2 6-3v-5" /></svg>;
    case "award": return <svg {...S(props)}><circle cx="12" cy="8" r="6" /><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5" /></svg>;
    case "send": return <svg {...S(props)}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>;
    case "image": return <svg {...S(props)}><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="M21 15l-5-5L5 21" /></svg>;
    case "link": return <svg {...S(props)}><path d="M7 17L17 7M8 7h9v9" /></svg>;
    case "video": return <svg {...F(props)}><polygon points="5 3 19 12 5 21 5 3" /></svg>;
    case "pause": return <svg {...F(props)}><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>;
    case "play": return <svg {...F(props)}><polygon points="6 4 20 12 6 20 6 4" /></svg>;
    case "star": return <svg {...F(props)}><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" /></svg>;
    case "github": return <svg {...F(props)}><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.6.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.3-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 3.9-1.3 6.8-5.1 6.8-9.6C22 6.6 17.5 2 12 2z" /></svg>;
    case "linkedin": return <svg {...F(props)}><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V8h3v11zM6.5 6.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM19 19h-3v-5.6c0-1.3-.5-2.2-1.7-2.2-.9 0-1.5.6-1.7 1.3-.1.2-.1.5-.1.8V19h-3V8h3v1.5c.4-.7 1.3-1.6 3-1.6 2.2 0 3.3 1.4 3.3 4.3V19z" /></svg>;
    case "externalLink": return <svg {...S(props)}><path d="M14 3h7v7M21 3l-9 9" /><path d="M19 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h5" /></svg>;
    case "globe": return <svg {...S(props)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg>;
    case "volume": return <svg {...S(props)}><path d="M11 5L6 9H3v6h3l5 4zM15.5 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /></svg>;
    case "volumeOff": return <svg {...S(props)}><path d="M11 5L6 9H3v6h3l5 4zM16 9.5l5 5M21 9.5l-5 5" /></svg>;
    default: return null;
  }
}
