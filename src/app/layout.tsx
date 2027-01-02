import type { Metadata } from "next";
import { Caveat, Inter, JetBrains_Mono, Space_Grotesk, Syne, Unbounded } from "next/font/google";
import "./globals.css";
import "./scenes.css";
import "./solid.css";
import "./scale.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_URL } from "@/data/seo";
import { PAGE_META } from "@/data/meta";
import { ScrollFX } from "@/components/ScrollFX";
import { BotBuddy } from "@/components/BotBuddy";

/* The build downloads the fonts and the site serves them itself, so no visitor waits for another server. globals.css gives them their names.
   Only the three seen first are loaded ahead. */
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-inter" });
const unbounded = Unbounded({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-unbounded" });
const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--f-syne" });
const space = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-space", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-mono", preload: false });
const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-caveat", preload: false });
const FONTS = [inter, unbounded, syne, space, mono, caveat].map((f) => f.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Safayat Hossen Alif, Software Engineer",
    template: "%s · Safayat Hossen Alif",
  },
  description:
    PAGE_META.home.description,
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
  authors: [{ name: "Safayat Hossen Alif", url: `${SITE_URL}/about` }],
  // lets search results show a large picture and as much text as fits
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  icons: {
    // the PNGs are for Google's search results, which take no SVG and want more than 48 pixels
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

/* "js" says the page scripts are on their way, "gl3" that this browser draws in 3D. If the scripts have not started after 4 seconds, both are taken off and everything shows as drawn.
   A tap on the menu button before the scripts are ready is noted, and Nav opens the menu as soon as it can. */
const noFlash = `var h=document.documentElement;h.classList.add('js');if(typeof WebGL2RenderingContext!=='undefined')h.classList.add('gl3');setTimeout(function(){h.classList.contains('sfx-on')||h.classList.remove('js','gl3')},4000);addEventListener('click',function(e){if(window.__menuTap!==null&&e.target.closest&&e.target.closest('.nav-menu'))window.__menuTap=1},true);try{var t=localStorage.getItem('theme');var ok=['mint','sage','peach','butter','sky'];document.documentElement.dataset.theme=(t&&ok.indexOf(t)>-1)?t:'mint';}catch(e){document.documentElement.dataset.theme='mint';}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={FONTS} data-theme="mint" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
        <ThemeProvider>{children}</ThemeProvider>
        <ScrollFX />
        <BotBuddy />
      </body>
    </html>
  );
}
