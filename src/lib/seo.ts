import type { Metadata } from "next";
import { CANONICAL_SITE_URL, getSiteUrl, site } from "@/lib/utils";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function absoluteUrl(path = "/") {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  ogType?: "website" | "article" | "profile";
  keywords?: string[];
}): Metadata {
  const url = options.path;
  const title = options.absoluteTitle
    ? { absolute: options.title }
    : options.title;

  return {
    title,
    description: options.description,
    keywords: options.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: options.ogType ?? "website",
      url,
      title: options.absoluteTitle ? options.title : `${options.title} | ${site.name}`,
      description: options.description,
      siteName: site.name,
      locale: "en_IN",
      alternateLocale: ["en_US", "en_GB"],
    },
    twitter: {
      card: "summary_large_image",
      title: options.absoluteTitle ? options.title : `${options.title} | ${site.name}`,
      description: options.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(items[items.length - 1]?.path || "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageJsonLd(options: {
  path: string;
  name: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const url = absoluteUrl(options.path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    isPartOf: { "@id": `${CANONICAL_SITE_URL}/#website` },
    about: { "@id": `${CANONICAL_SITE_URL}/#person` },
    ...(options.breadcrumbs?.length
      ? { breadcrumb: { "@id": `${url}#breadcrumb` } }
      : {}),
  };
}

export function withUtm(
  href: string,
  params: {
    source: string;
    medium?: string;
    campaign?: string;
    content?: string;
  },
) {
  try {
    const url = new URL(href);
    url.searchParams.set("utm_source", params.source);
    url.searchParams.set("utm_medium", params.medium || "referral");
    url.searchParams.set("utm_campaign", params.campaign || "portfolio");
    if (params.content) url.searchParams.set("utm_content", params.content);
    return url.toString();
  } catch {
    return href;
  }
}

/** Shared keyword set for brand discoverability — used sparingly in metadata. */
export const brandKeywords = [
  "Venkatesh Thanneeru",
  "Thanneeru",
  "Web and Mobile App Developer",
  "Web Developer India",
  "Mobile App Developer India",
  "Full Stack Developer",
  "React Developer",
  "React Native Developer",
  "Flutter Developer",
  "Next.js Developer",
  "Mobile App Developer Hyderabad",
] as const;
