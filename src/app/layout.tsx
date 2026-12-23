import type { Metadata } from "next";
import "./globals.css";
import "./scenes.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollFX } from "@/components/ScrollFX";
import { BotBuddy } from "@/components/BotBuddy";

export const metadata: Metadata = {
  metadataBase: new URL("https://safayatalif.dev"),
  title: {
    default: "Safayat Hossen Alif — Software Engineer",
    template: "%s · Safayat Hossen Alif",
  },
  description:
    "Software Engineer building enterprise HIS/ERP systems, multi-tenant SaaS platforms, and real-time web applications — from requirements to cloud production.",
  keywords: [
    "Safayat Hossen Alif",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "NestJS",
    "Laravel",
    "ERP",
    "Dhaka",
  ],
  authors: [{ name: "Safayat Hossen Alif", url: "https://github.com/safayatalif" }],
  openGraph: {
    title: "Safayat Hossen Alif — Software Engineer",
    description: "Enterprise ERP, multi-tenant SaaS, and real-time web apps — requirements to production.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

const noFlash = `try{var t=localStorage.getItem('theme');var ok=['mint','sage','peach','butter','sky'];document.documentElement.dataset.theme=(t&&ok.indexOf(t)>-1)?t:'mint';}catch(e){document.documentElement.dataset.theme='mint';}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="mint" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@700;800&family=Unbounded:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
        <ThemeProvider>{children}</ThemeProvider>
        <ScrollFX />
        <BotBuddy />
      </body>
    </html>
  );
}
