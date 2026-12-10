import { projects } from "@/data/projects";
import type { ProjectType } from "@/types";
import { projectTypes } from "@/types";

export const site = {
  name: "Venkatesh Thanneeru",
  shortName: "Venkatesh",
  role: "Freelance Mobile & Web Application Developer",
  title: "Venkatesh Thanneeru | Freelance Mobile & Web Developer",
  description:
    "Freelance mobile and web developer with 5+ years of experience engineering applications, APIs, and cloud deployment for startups, agencies, and businesses.",
  location: "Hyderabad, India",
  availability: "Available for Projects",
} as const;

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  return value.replace(/\/$/, "");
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
