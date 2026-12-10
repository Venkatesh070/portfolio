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
  availability: "Available for Freelance Projects",
} as const;

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  return value.replace(/\/$/, "");
}

export function getPublicContacts() {
  return {
    siteUrl: getSiteUrl(),
    email: process.env.NEXT_PUBLIC_EMAIL?.trim() ?? "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ?? "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ?? "",
  };
}

export function isHttpUrl(value: string) {
  return value.startsWith("https://") || value.startsWith("http://");
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function whatsappHref(number: string) {
  const digits = number.replace(/\D/g, "");
  const text = "Hi Venkatesh, I would like to discuss a project.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function isProjectType(value: string): value is ProjectType {
  return (projectTypes as readonly string[]).includes(value);
}

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function contactHref(projectType?: string) {
  if (!projectType) return "/#contact";
  return `/?projectType=${encodeURIComponent(projectType)}#contact`;
}
