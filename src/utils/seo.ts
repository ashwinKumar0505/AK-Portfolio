import { PROFILE, SITE_URL } from "../data/profile";
import { PRODUCTS, ProductItem, getProductBySlug } from "../data/products";

export interface PageSeoMetadata {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: "website" | "article";
  jsonLd: Record<string, unknown>[];
}

const HOME_TITLE = "Ashwin Kumar | Senior Frontend Engineer & Product Builder";
const HOME_DESCRIPTION =
  "Senior Frontend Engineer with 7+ years of experience, including 2+ years of technical leadership in React, TypeScript, frontend architecture, fintech, and AI-powered product development. Builder of Snapcode, Tradedia, and Jobdia.";

function buildPersonJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.portraitFallback}`,
    jobTitle: PROFILE.role,
    description: HOME_DESCRIPTION,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    sameAs: [PROFILE.socials.linkedin, PROFILE.socials.github, PROFILE.socials.medium],
    knowsAbout: [
      "Technical Leadership",
      "Frontend System Design",
      "Mentoring & Coaching",
      "React",
      "TypeScript",
      "Frontend Architecture",
      "Micro-Frontends",
      "Web Performance",
      "Web Accessibility",
      "Fintech",
      "AI Product Engineering",
      "Python",
      "FastAPI",
    ],
  };
}

function buildProductJsonLd(product: ProductItem): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: product.category,
    operatingSystem: "Web",
    url: product.website,
    description: product.description,
    image: `${SITE_URL}${product.screenshot}`,
    creator: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
  };
}

export function getSeoForPath(pathname: string): PageSeoMetadata {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const productMatch = normalized.match(/^\/products\/([a-z0-9-]+)$/i);
  const product = productMatch ? getProductBySlug(productMatch[1]) : undefined;

  if (product) {
    return {
      title: `${product.name} Case Study | ${PROFILE.name}`,
      description: `${product.headline}. ${product.description}`,
      canonical: `${SITE_URL}/products/${product.slug}`,
      ogImage: `${SITE_URL}${product.screenshot}`,
      ogImageAlt: product.screenshotAlt,
      ogType: "article",
      jsonLd: [buildProductJsonLd(product)],
    };
  }

  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/og-image.png`,
    ogImageAlt: "Ashwin Kumar — Senior Frontend Engineer & Product Builder",
    ogType: "website",
    jsonLd: [
      buildPersonJsonLd(),
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: HOME_TITLE,
        url: `${SITE_URL}/`,
        description: HOME_DESCRIPTION,
      },
      ...PRODUCTS.map(buildProductJsonLd),
    ],
  };
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderHeadTags(seo: PageSeoMetadata): string {
  const ldScripts = seo.jsonLd
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
    )
    .join("\n    ");

  return [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="author" content="${escapeAttr(PROFILE.name)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:site_name" content="${escapeAttr(PROFILE.name)}" />`,
    `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`,
    ldScripts,
  ].join("\n    ");
}
