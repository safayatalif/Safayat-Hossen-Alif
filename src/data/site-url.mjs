/**
 * The site's main address: canonical links, share previews, the sitemap and the redirect below all use it.
 * It has to be the one Vercel serves the site on. Vercel sends safayat.me to www.safayat.me, so it has the www here.
 * If the bare address becomes the main one in Vercel (Settings, Domains), take the www off here too.
 */
export const SITE_URL = "https://www.safayat.me";

/**
 * Earlier addresses people may still have. Each page there opens the same page on SITE_URL. Keep their Vercel projects, or the links stop working.
 * Never add safayat.me or www.safayat.me: Vercel already sends one to the other, and a second rule here could make a loop.
 */
export const OLD_HOSTS = ["safayat-hossen-alif.vercel.app", "safayat-hossen-alif-5hcm.vercel.app"];
