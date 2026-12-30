import type { Letter } from "../data/letter.ts";
import { greetingName } from "./contact.ts";

/**
 * The two emails of the contact form, in the look of the form itself: a letter with an air mail edge on the site's paper.
 * Email apps know little CSS, so the layout is tables with inline styles. The site's fonts load where the app allows it
 * (Apple Mail does, Gmail doesn't), and everything that matters is text or has its words in the picture's alt.
 */
export type Mail = { subject: string; html: string; text: string };
export type Sender = { name: string; role: string; place: string; github: string; linkedin: string; url: string };

// the site's first theme, Mint
const C = { paper: "#F4F5F0", tint: "#D9E8DA", rule: "#DCE6DC", ink: "#12241B", ink2: "#43544A", ink3: "#58665E", ac: "#187449", lite: "#46C58C", dark: "#0F4A2F", onDark: "#F1F7F1" };
const REST = "'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const F = { name: `Syne,${REST}`, title: `Unbounded,${REST}`, body: `Inter,${REST}`, bold: `'Space Grotesk',${REST}`, hand: `Caveat,${REST}` };
const FONTS = "https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter:wght@400;600&family=Space+Grotesk:wght@600&family=Syne:wght@800&family=Unbounded:wght@700&display=swap";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const table = (inner: string, style = "", attrs = `width="100%"`) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" ${attrs} style="border-collapse:separate;border-spacing:0;${style}">${inner}</table>`;

/** The striped edge of an air mail envelope, like the form on the site. */
const EDGE = table(
  `<tr>${Array.from({ length: 31 }, (_, i) => [C.ac, C.paper, C.lite, C.paper][i % 4]).map((c) => `<td height="6" bgcolor="${c}" style="height:6px;font-size:0;line-height:0;background:${c}">&nbsp;</td>`).join("")}</tr>`,
  "table-layout:fixed",
);

const button = (href: string, label: string) =>
  table(
    `<tr><td bgcolor="${C.dark}" style="border-radius:999px;background:${C.dark}"><a href="${esc(href)}" style="display:inline-block;padding:15px 28px;font:600 16px/20px ${F.bold};color:${C.onDark};text-decoration:none">${label}</a></td></tr>`,
    "",
    "",
  );

const link = (href: string, t: string) => `<a href="${esc(href)}" style="color:${C.ac};text-decoration:underline">${t}</a>`;

/** Its words are drawn in, in the site's own title font; the alt says them where pictures are off. */
const picture = (s: Sender, file: string, alt: string) =>
  `<img src="${esc(s.url)}/mail/${file}.gif" width="600" alt="${alt}" style="display:block;width:100%;max-width:600px;height:auto;border:0;background:${C.tint};font:700 28px/60px ${F.title};color:${C.ink}">`;

function page(title: string, preview: string, body: string, s: Sender, foot: string) {
  const at = s.name.lastIndexOf(" ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<meta name="format-detection" content="telephone=no,date=no,address=no,email=no">
<title>${esc(title)}</title>
<style>@import url("${FONTS}");</style>
<style>
body{margin:0;padding:0}
@media (max-width:480px){.out{padding:22px 20px 34px!important}.big{font-size:25px!important;line-height:33px!important}}
</style>
</head>
<body style="margin:0;padding:0;background:${C.paper};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preview)}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>
${table(
    `<tr><td class="out" align="center" style="padding:36px 24px 44px">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<div style="max-width:600px;margin:0 auto;text-align:left">${table(
      `<tr><td style="padding:0 0 18px"><a href="${esc(s.url)}" style="font:800 18px/24px ${F.name};letter-spacing:-.035em;color:${C.ink};text-decoration:none">${esc(s.name.slice(0, at))} <span style="color:${C.ac}">${esc(s.name.slice(at + 1))}</span>.</a></td></tr>
${body}
<tr><td style="padding:34px 0 0">${EDGE}</td></tr>
<tr><td style="padding:16px 0 0;font:400 13px/21px ${F.body};color:${C.ink3}">${foot}</td></tr>`,
    )}</div>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>`,
    `background:${C.paper}`,
    `width="100%" bgcolor="${C.paper}"`,
  )}
</body>
</html>`;
}

/** To Safayat: the letter itself, who it is from, and one button to answer it. */
export function letterMail(l: Letter, s: Sender): Mail {
  const reply = `mailto:${encodeURIComponent(l.email).replace("%40", "@")}?subject=${encodeURIComponent(`Re: ${l.topic}`)}`;
  const wrap = "word-break:break-word;overflow-wrap:anywhere";
  const body = `<tr><td>${EDGE}${picture(s, "letter", "New letter for you")}</td></tr>
<tr><td style="padding:30px 0 0;${wrap}"><h1 class="big" style="margin:0;font:700 28px/36px ${F.title};letter-spacing:-.04em;color:${C.ink}">${esc(l.name)} wrote to you</h1></td></tr>
<tr><td style="padding:12px 0 0;font:400 16px/28px ${F.body};color:${C.ink2};${wrap}">About: <b style="font-weight:600;color:${C.ink}">${esc(l.topic)}</b><br>From: ${link(reply, esc(l.email))}</td></tr>
<tr><td style="padding:24px 0 0">${table(
    `<tr><td style="border-top:1px solid ${C.rule};border-bottom:1px solid ${C.rule};background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 33px,${C.rule} 33px,${C.rule} 34px);font:400 17px/34px ${F.body};color:${C.ink};${wrap}">${esc(l.message).replace(/\n/g, "<br>")}</td></tr>`,
  )}</td></tr>
<tr><td style="padding:30px 0 0">${button(reply, `Reply to ${esc(greetingName(l.name) || "this letter")}`)}</td></tr>`;
  return {
    subject: `${l.name}: ${l.topic}`,
    html: page(`${l.name} wrote to you`, l.message.slice(0, 140), body, s, "Sent from the contact form on your site. Pressing reply in your email app goes to them too."),
    text: `${l.name} wrote to you from your site.\n\nAbout: ${l.topic}\nFrom: ${l.email}\n\n${l.message}\n\nPress reply to answer them.`,
  };
}

const ABOUT: Record<string, string> = { "A new website": " about a new website", "A SaaS product": " about a SaaS product", "An ERP system": " about an ERP system" };

/** To the visitor: their letter arrived. Nothing they typed is in it, apart from one checked word of their name. */
export function confirmMail(l: Letter, s: Sender): Mail {
  const title = "Your letter landed";
  const first = greetingName(l.name);
  const hi = first ? `Hi ${first},` : "Hi there,";
  const got = `Thank you for writing. Your letter${ABOUT[l.topic] ?? ""} is in my inbox. I'll read it and write back to you at this address.`;
  const more = "Did you forget something? Reply to this email and it reaches me too.";
  const why = "You got this email because someone typed your address into the contact form on my site. If it wasn't you, you can ignore it.";
  const p = `margin:0 0 16px;font:400 17px/28px ${F.body};color:${C.ink2}`;
  const body = `<tr><td>${EDGE}${picture(s, "landed", title)}</td></tr>
<tr><td style="padding:30px 0 0"><div style="font:600 24px/32px ${F.hand};color:${C.ac};padding-bottom:12px">${esc(hi)}</div><p style="${p}">${got}</p><p style="${p}">${more}</p></td></tr>
<tr><td style="padding:12px 0 0">${button(`${s.url}/projects`, "See my work")}</td></tr>
<tr><td style="padding:34px 0 0;font:400 15px/25px ${F.body};color:${C.ink2}"><span style="font:600 18px/28px ${F.bold};color:${C.ink}">${esc(s.name)}</span><br>${esc(s.role)}, ${esc(s.place)}<br>${link(s.linkedin, "LinkedIn")} &nbsp; ${link(s.github, "GitHub")}</td></tr>`;
  return {
    subject: title,
    html: page(title, "It's in my inbox, and I'll write back to you.", body, s, why),
    text: `${hi}\n\n${got}\n\n${more}\n\nMy work: ${s.url}/projects\n\n${s.name}\n${s.role}, ${s.place}\n${s.linkedin}\n${s.github}\n\n${why}`,
  };
}
