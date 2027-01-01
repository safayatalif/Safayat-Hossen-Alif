import type { IconName } from "@/components/icons";
import { SITE } from "./site";

/**
 * What the Privacy page says. Every line describes what the code does today, so change it together with the code:
 * the robot is src/app/api/bot/route.api.ts, its calls are src/lib/call.ts and src/app/api/bot/call/route.api.ts, reading aloud is src/lib/voice.ts, the form is ContactForm.tsx and src/app/api/contact/route.api.ts,
 * saved settings are ThemeProvider.tsx and BotBuddy.tsx.
 */
export const PRIVACY_UPDATED = "2 January 2027";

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

/** Without a Resend key the form opens the visitor's email app. The page follows the same setting, so it stays true either way. */
const FORM: Pick<PrivacyPart, "text" | "stops" | "links"> = process.env.RESEND_API_KEY
  ? {
      text: [
        "When you press send, your name, email address, topic and message go to this site's server and on to Resend, the service that sends my email. It brings your letter to my Gmail inbox and sends a short confirmation to the address you typed.",
        "This site keeps no copy. Resend keeps sent emails for a limited time, 30 days on the plan I use. To stop misuse, the server counts letters per IP address, in memory only.",
      ],
      links: [{ t: "Resend privacy", href: "https://resend.com/legal/privacy-policy" }],
      stops: [{ icon: "user", t: "You" }, { icon: "send", t: "Resend" }, { icon: "mail", t: "My inbox" }],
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
  {
    id: "call",
    title: "Calls with the robot",
    text: [
      "The microphone is off until you press call and your browser asks you to allow it. It goes off again when the call ends.",
      "During a call your voice goes straight from your browser to Google's Gemini, which answers with its own voice, so Google also receives your IP address. I use the free version, so Google may use the call to improve its products, and people there may listen to it or read it. Please don't say private details.",
      "This site keeps no recording. What was said shows as text in the chat and is gone when you reload or close the page. To stop misuse, the server counts calls per IP address, in memory only. If the line drops, the text of the call so far goes to Gemini again, so the robot can go on.",
      "Calls aren't offered in the EEA, the UK and Switzerland.",
    ],
    links: [{ t: "Gemini API terms", href: "https://ai.google.dev/gemini-api/terms" }],
    stops: [{ icon: "mic", t: "Your voice" }, { icon: "sparkles", t: "Google Gemini" }],
    from: 0,
  },
  { id: "form", title: "The contact form", ...FORM, from: 0 },
  {
    id: "browser",
    title: "What stays in your browser",
    text: [
      "Your colour theme and a few notes for the robot, such as staying still or having met you, are saved in your browser, so the site remembers them. They aren't sent to me. Clearing this site's data in your browser removes them.",
      "If you listen to an article or turn on reading aloud in the robot chat, your browser's own voice does the reading. Some browsers use an online voice for that, and then the text goes to that voice service.",
      "This site sets no cookies, shows no ads and uses no analytics.",
    ],
    stops: [{ icon: "sun", t: "Your theme" }, { icon: "monitor", t: "Your browser" }],
    from: 0,
  },
  {
    id: "hosting",
    title: "Hosting",
    text: [
      "The site runs on Vercel. When a page loads, Vercel receives your IP address and basic details about your browser. It also works out your country from the address, which is how the robot knows which answers to use.",
      "Pictures and fonts come from this site itself, so opening a page contacts nobody else.",
    ],
    links: [{ t: "Vercel privacy", href: "https://vercel.com/legal/privacy-policy" }],
    stops: [{ icon: "monitor", t: "Your browser" }, { icon: "cloud", t: "Vercel" }],
    from: 0,
  },
];

export const PRIVACY_CONTACT = SITE.email;
