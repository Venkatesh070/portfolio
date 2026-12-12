import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/utils";

const PUBLIC_PATHS = ["/", "/works", "/contact", "/privacy", "/terms"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = PUBLIC_PATHS.map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/works" || path === "/contact" ? 0.9 : 0.5,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Absolute HTTPS only; drop duplicates and any non-canonical hosts.
  const seen = new Set<string>();
  return [...staticEntries, ...projectEntries].filter((entry) => {
    if (!entry.url.startsWith(`${siteUrl}`)) return false;
    if (!entry.url.startsWith("https://")) return false;
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
