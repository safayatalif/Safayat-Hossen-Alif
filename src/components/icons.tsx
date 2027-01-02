import type { SVGProps } from "react";

export type IconName =
  | "code" | "laptop" | "mouse" | "keyboard" | "terminal" | "server" | "cpu"
  | "cloud" | "gitBranch" | "database" | "cursor" | "monitor" | "boxes"
  | "sparkles" | "zap" | "search" | "layout" | "check" | "rocket" | "shield"
  | "building" | "user" | "arrowUpRight" | "arrowRight" | "chevronLeft"
  | "chevronRight" | "mail" | "phone" | "mapPin" | "menu" | "x" | "leaf"
  | "mountain" | "sun" | "cloudTheme" | "grad" | "award" | "send" | "image"
  | "video" | "play" | "pause" | "pin" | "tilt" | "star" | "github" | "linkedin" | "link" | "externalLink" | "globe" | "volume" | "volumeOff" | "mic" | "micOff" | "hangUp"
  | "cart" | "calendar" | "card" | "upload" | "download" | "truck" | "file" | "heart" | "chat" | "book" | "clock" | "tag" | "users" | "chart" | "lock" | "wrench" | "home" | "gift" | "pen" | "pill" | "gavel" | "utensils";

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
    case "pin": return <svg {...S(props)}><path d="M12 17v5" /><path className="ic-fill" d="M9 10.8a2 2 0 01-1.1 1.8l-1.8.9A2 2 0 005 15.2V16a1 1 0 001 1h12a1 1 0 001-1v-.8a2 2 0 00-1.1-1.7l-1.8-.9A2 2 0 0115 10.8V7a1 1 0 011-1 2 2 0 000-4H8a2 2 0 000 4 1 1 0 011 1z" /></svg>;
    case "tilt": return <svg {...S(props)}><rect x="8" y="5" width="9" height="15" rx="2" transform="rotate(18 12.5 12.5)" /><path d="M6 4.5A10 10 0 003 9M19 20.5a10 10 0 002.5-4" /></svg>;
    case "play": return <svg {...F(props)}><polygon points="6 4 20 12 6 20 6 4" /></svg>;
    case "star": return <svg {...F(props)}><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" /></svg>;
    case "github": return <svg {...F(props)}><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.6.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.3-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 3.9-1.3 6.8-5.1 6.8-9.6C22 6.6 17.5 2 12 2z" /></svg>;
    case "linkedin": return <svg {...F(props)}><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V8h3v11zM6.5 6.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM19 19h-3v-5.6c0-1.3-.5-2.2-1.7-2.2-.9 0-1.5.6-1.7 1.3-.1.2-.1.5-.1.8V19h-3V8h3v1.5c.4-.7 1.3-1.6 3-1.6 2.2 0 3.3 1.4 3.3 4.3V19z" /></svg>;
    case "externalLink": return <svg {...S(props)}><path d="M14 3h7v7M21 3l-9 9" /><path d="M19 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h5" /></svg>;
    case "globe": return <svg {...S(props)}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg>;
    case "volume": return <svg {...S(props)}><path d="M11 5L6 9H3v6h3l5 4zM15.5 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /></svg>;
    case "mic": return <svg {...S(props)}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3" /></svg>;
    case "micOff": return <svg {...S(props)}><path d="M15 9.5V6a3 3 0 00-5.7-1.3M9 9v2a3 3 0 004.5 2.6M5.5 11.5a6.5 6.5 0 0010 5.5M18.5 11.5c0 .8-.1 1.5-.4 2.2M12 18v3M4 3.5l16 17" /></svg>;
    case "hangUp": return <svg {...S(props)}><path d="M3.3 14.2c4.8-4.3 12.6-4.3 17.4 0 .5.4.6 1.2.2 1.7l-1.3 1.8c-.4.5-1 .7-1.6.4l-2.3-1.1c-.5-.2-.8-.7-.8-1.2v-1.7a11 11 0 00-5.8 0v1.7c0 .5-.3 1-.8 1.2L6 18.1c-.6.3-1.2.1-1.6-.4l-1.3-1.8c-.4-.5-.3-1.3.2-1.7z" /></svg>;
    case "volumeOff": return <svg {...S(props)}><path d="M11 5L6 9H3v6h3l5 4zM16 9.5l5 5M21 9.5l-5 5" /></svg>;
    case "cart": return <svg {...S(props)}><path d="M3 4h2l2.4 11h10.4L20 7H6" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="16.5" cy="19.5" r="1.4" /></svg>;
    case "calendar": return <svg {...S(props)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></svg>;
    case "card": return <svg {...S(props)}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>;
    case "upload": return <svg {...S(props)}><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4" /></svg>;
    case "download": return <svg {...S(props)}><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4" /></svg>;
    case "truck": return <svg {...S(props)}><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z" /><circle cx="7" cy="18.5" r="2" /><circle cx="17.5" cy="18.5" r="2" /></svg>;
    case "file": return <svg {...S(props)}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5" /></svg>;
    case "heart": return <svg {...S(props)}><path d="M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0112 6.6a4.8 4.8 0 019 2.2c0 3.2-2 6.7-9 11.7z" /></svg>;
    case "chat": return <svg {...S(props)}><path d="M21 12a8 8 0 01-11.6 7.1L4 21l1.9-5.2A8 8 0 1121 12z" /></svg>;
    case "book": return <svg {...S(props)}><path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.5v14" /></svg>;
    case "clock": return <svg {...S(props)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>;
    case "tag": return <svg {...S(props)}><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9z" /><path d="M8 8h.01" /></svg>;
    case "users": return <svg {...S(props)}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0113 0M16 5a3.3 3.3 0 010 6.4M18 14.5a6 6 0 013.5 5.5" /></svg>;
    case "chart": return <svg {...S(props)}><path d="M4 4v16h16M8.5 16v-4M13 16V8M17.5 16v-6" /></svg>;
    case "lock": return <svg {...S(props)}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>;
    case "wrench": return <svg {...S(props)}><path d="M14.5 6.5a4.5 4.5 0 015.6-1.1l-3 3 1.5 1.5 3-3a4.5 4.5 0 01-6.2 5.7L8 20a2.1 2.1 0 01-3-3l7.4-7.4a4.5 4.5 0 012.1-3.1z" /></svg>;
    case "home": return <svg {...S(props)}><path d="M3 11l9-8 9 8M5.5 9.5V20h13V9.5M10 20v-6h4v6" /></svg>;
    case "gift": return <svg {...S(props)}><rect x="3" y="9" width="18" height="4" rx="1" /><path d="M5 13v8h14v-8M12 9v12M12 9C8 9 6.5 7.5 6.5 6S9 3.5 12 9c3-5.5 5.5-4.5 5.5-3S16 9 12 9z" /></svg>;
    case "pen": return <svg {...S(props)}><path d="M4 20l1.2-4.6L16.6 4a2 2 0 012.9 0l.5.5a2 2 0 010 2.9L8.6 18.8zM14.5 6.1l3.4 3.4" /></svg>;
    case "pill": return <svg {...S(props)}><path d="M4.6 12.4l7.8-7.8a4.95 4.95 0 017 7l-7.8 7.8a4.95 4.95 0 01-7-7zM8.5 8.5l7 7" /></svg>;
    case "gavel": return <svg {...S(props)}><path d="M13.5 4l6.5 6.5M11 6.5l6.5 6.5M12.2 5.3L16 9l-4.2 4.2L8 9.4zM9.8 11.3L3.5 17.6l2.9 2.9 6.3-6.3M14 21h7" /></svg>;
    case "utensils": return <svg {...S(props)}><path d="M6 3v7a2.5 2.5 0 005 0V3M8.5 3v18M17 21v-8M17 13c-2 0-3-2-3-5s1-5 3-5z" /></svg>;
    default: return null;
  }
}
