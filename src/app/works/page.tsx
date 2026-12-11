import type { Metadata } from "next";
import { WorksGallery } from "@/components/works/WorksGallery";
import { WorksHero } from "@/components/works/WorksHero";
import { projects } from "@/data/projects";
import { site } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Work | ${site.name}`,
  description:
    "Mobile and web product work across retail, real estate, fintech, telecom, and platforms.",
  alternates: { canonical: "/works" },
};

/** Mixed gallery order for /works only — home Selected Works stays unchanged. */
const WORKS_ORDER = [
  "hdc",
  "clickit",
  "good-to-grab",
  "propflo",
  "mla-on-wheels",
  "sathya",
  "everquid",
  "tfs",
  "kk-surveys",
  "zynking",
  "timeless-detailing",
  "mytelkom",
  "assured-sum",
] as const;

function worksProjects() {
  const rank = new Map<string, number>(
    WORKS_ORDER.map((slug, index) => [slug, index]),
  );
  return [...projects].sort((a, b) => {
    const left = rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const right = rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return left - right;
  });
}

export default function WorksPage() {
  const galleryProjects = worksProjects();

  return (
    <div className="wa-page">
      <WorksHero count={galleryProjects.length} />
      <WorksGallery projects={galleryProjects} />
    </div>
  );
}
