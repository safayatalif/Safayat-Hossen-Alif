import type { IconName } from "@/components/icons";
import { SITE } from "./site";

/**
 * What the Privacy page says. Every line describes what the code does today, so change it together with the code:
 * the robot is src/app/api/bot/route.api.ts, the form is ContactForm.tsx, saved settings are ThemeProvider.tsx and BotBuddy.tsx.
 */
export const PRIVACY_UPDATED = "27 December 2026";

export type Stop = { icon: IconName; t: string };
export type PrivacyPart = {
  id: string;
  title: string;
  text: string[];
  links?: { t: string; href: string }[];
  /** the picture: each stop your words or data pass, left to right */
  stops: Stop[];
  /** the stop the data starts from: 0 travels right, 1 travels out both ways */
  from: 0 | 1;
};

/** The form has two ways to work (see ContactForm.tsx). The page follows the same settings, so it stays true when a form service is switched on. */
const FORM_SERVICE = !!(process.env.NEXT_PUBLIC_WEB3FORMS_KEY || process.env.NEXT_PUBLIC_FORM_ENDPOINT);

const FORM: Pick<PrivacyPart, "text" | "stops"> = FORM_SERVICE
  ? {
      text: [
        "When you press send, your name, email address, topic and message go to a form service, which passes them on to me.",
        "This site itself keeps no copy.",
      ],
      stops: [{ icon: "user", t: "You" }, { icon: "send", t: "Form service" }, { icon: "mail", t: "My inbox" }],
    }
  : {
      text: [
        "The form opens your own email app, with your name, email address, topic and message filled in. Nothing is sent until you press send there.",
        "Your email then arrives in my Gmail inbox, like any other email. This site keeps no copy.",
      ],
      stops: [{ icon: "user", t: "You" }, { icon: "send", t: "Your email app" }, { icon: "mail", t: "My inbox" }],
    };

export const PRIVACY: PrivacyPart[] = [
  {
    id: "robot",
    title: "The robot chat",
    text: [
      "What you type goes to this site's server and on to Google's Gemini, which writes the answer. The last few messages go along, so the robot can follow the chat.",
      "I use the free version of Gemini. Google may use what you type to improve its products, and people there may read it, so please don't type private details.",
      "This site doesn't save the chat. It's gone when you reload or close the page. To stop misuse, the server counts questions per IP address, in memory only.",
      "Visitors in the EEA, the UK and Switzerland get answers I prepared, and so does everyone when Gemini is switched off. Then nothing you type goes to Google.",
    ],
    links: [{ t: "Gemini API terms", href: "https://ai.google.dev/gemini-api/terms" }],
    stops: [{ icon: "chat", t: "You" }, { icon: "globe", t: "This site" }, { icon: "sparkles", t: "Google Gemini" }],
    from: 0,
  },
  { id: "form", title: "The contact form", ...FORM, from: 0 },
  {
    id: "browser",
    title: "What stays in your browser",
    text: [
      "Your colour theme and a few notes for the robot, such as staying still or having met you, are saved in your browser, so the site remembers them. They aren't sent to me. Clearing this site's data in your browser removes them.",
      "If you turn on reading aloud, your browser's own voice reads the answers. Some browsers use an online voice for that.",
      "This site sets no cookies, shows no ads and uses no analytics.",
    ],
    stops: [{ icon: "sun", t: "Your theme" }, { icon: "monitor", t: "Your browser" }],
    from: 0,
  },
  {
    id: "hosting",
    title: "Hosting and fonts",
    text: [
      "The site runs on Vercel, and its fonts come from Google Fonts. When a page loads, both receive your IP address and basic details about your browser. Vercel also works out your country from it, which is how the robot knows which answers to use.",
    ],
    links: [
      { t: "Vercel privacy", href: "https://vercel.com/legal/privacy-policy" },
      { t: "Google privacy", href: "https://policies.google.com/privacy" },
    ],
    stops: [{ icon: "cloud", t: "Vercel" }, { icon: "monitor", t: "Your browser" }, { icon: "book", t: "Google Fonts" }],
    from: 1,
  },
];

export const PRIVACY_CONTACT = SITE.email;
