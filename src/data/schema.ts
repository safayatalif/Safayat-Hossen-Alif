import { SITE, SERVICES_FULL } from "./site";
import { SITE_URL, ogImage } from "./seo";
import type { Post } from "./posts";
import type { Project } from "./projects";

/** schema.org data. Every page points to the same person and site by @id. */
const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;
const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export const personLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: SITE_URL,
  image: `${SITE_URL}/profile-about-cut.webp`,
  jobTitle: SITE.role,
  description: SITE.bio,
  worksFor: { "@type": "Organization", name: "Gigabit" },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  knowsAbout: ["AI agents", "Multi-tenant SaaS", "Custom software", "Technical SEO", "Generative engine optimization", "Hospital ERP", "Next.js", "NestJS", "Laravel", "PostgreSQL", "Oracle Database"],
  sameAs: [SITE.github, SITE.linkedin],
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: SITE.name,
  description: SITE.bio,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqLd = (faq: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const postLd = (p: Post) => ({
  "@type": "BlogPosting",
  "@id": `${SITE_URL}/blog/${p.slug}#article`,
  mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
  headline: p.title,
  description: p.metaDescription,
  abstract: p.answer,
  image: `${SITE_URL}${ogImage(`post-${p.slug}`)}`,
  datePublished: p.published,
  dateModified: p.updated,
  author: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
  isPartOf: { "@id": SITE_ID },
  articleSection: p.category,
  keywords: p.keywords.join(", "),
  wordCount: p.words,
  inLanguage: "en",
  ...(p.sources.length ? { citation: p.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })) } : {}),
});

export const projectLd = (p: Project, description: string, abstract?: string) => ({
  "@type": "CreativeWork",
  "@id": `${SITE_URL}/projects/${p.slug}#project`,
  name: p.title,
  headline: `${p.title}: ${p.cat}`,
  description,
  ...(abstract ? { abstract } : {}),
  url: `${SITE_URL}/projects/${p.slug}`,
  image: `${SITE_URL}${ogImage(`project-${p.slug}`)}`,
  creator: { "@id": PERSON_ID },
  keywords: p.tags.join(", "),
  ...(p.link && p.live ? { sameAs: p.link } : {}),
});

export const servicesLd = SERVICES_FULL.map((s) => ({
  "@type": "Service",
  "@id": `${SITE_URL}/services#${s.id}`,
  name: s.title,
  serviceType: s.title,
  description: s.desc,
  url: `${SITE_URL}/services#${s.id}`,
  provider: { "@id": PERSON_ID },
  areaServed: "Worldwide",
}));
