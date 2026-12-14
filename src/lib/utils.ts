import { projects } from "@/data/projects";
import type { ProjectType } from "@/types";
import { projectTypes } from "@/types";

/** Canonical production origin. Used for sitemap, robots, and metadata in production. */
export const CANONICAL_SITE_URL = "https://thanneeru.in";

export const site = {
  name: "Venkatesh Thanneeru",
  shortName: "Venkatesh",
  role: "Web and Mobile App Developer",
  title: "Venkatesh Thanneeru | Web & Mobile App Developer",
  description:
    "Venkatesh Thanneeru is a Web and Mobile App Developer in India, specializing in modern web applications, cross-platform mobile apps, React, Next.js, React Native, Flutter, Node.js and cloud solutions.",
  location: "India",
  locationDetail: "Hyderabad, Telangana, India",
  availability: "Available for Projects",
} as const;

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** True for a public absolute HTTPS origin (not localhost / preview hosts). */
export function isPublicSiteUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host.endsWith(".local") ||
      host.endsWith(".vercel.app")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Site origin for sitemap, robots, canonicals, and JSON-LD.
 * Local development may use localhost. Production builds never emit localhost
 * or Vercel preview hosts — they fall back to the canonical domain.
 */
export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || "";
  const isProdBuild =
    process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production";

  if (isProdBuild) {
    if (configured && isPublicSiteUrl(configured)) return configured;
    return CANONICAL_SITE_URL;
  }

  if (configured) return configured;
  return "http://localhost:3000";
}

export const DEFAULT_WHATSAPP = "919515888052";
export const DEFAULT_CONTACT_EMAIL = "vthanneeru007@gmail.com";

export function getPublicContacts() {
  return {
    siteUrl: getSiteUrl(),
    email: process.env.NEXT_PUBLIC_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ?? "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ?? "",
  };
}

export function isHttpUrl(value: string) {
  return value.startsWith("https://") || value.startsWith("http://");
}

/** Strip paste junk / invisible characters before validating. */
export function normalizeEmail(value: string) {
  return value
    .trim()
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, "")
    .toLowerCase();
}

/** Practical email check for form input (not full RFC). */
export function isEmail(value: string) {
  const email = normalizeEmail(value);
  if (email.length < 5 || email.length > 160) return false;
  // local@domain.tld — allows +, ., _, -, and multi-part domains
  return /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(
    email,
  );
}

export function whatsappHref(
  number: string,
  text = "Hi Venkatesh, I would like to discuss a project.",
) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function enquiryMailtoHref(subject: string, body: string) {
  const to = process.env.NEXT_PUBLIC_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function isProjectType(value: string): value is ProjectType {
  return (projectTypes as readonly string[]).includes(value);
}

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function contactHref(projectType?: string) {
  if (!projectType) return "/contact";
  return `/contact?projectType=${encodeURIComponent(projectType)}`;
}
