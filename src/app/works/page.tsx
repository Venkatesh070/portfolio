import type { Metadata } from "next";
import Link from "next/link";
import { WorksGallery } from "@/components/works/WorksGallery";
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
      <header className="wa-hero">
        <div className="wa-hero-title">
          <h1>
            Work
            <sup>({galleryProjects.length})</sup>
          </h1>
        </div>
        <div className="wa-hero-copy">
          <p>
            Mobile apps and web products for startups, agencies, and businesses — retail, real
            estate, fintech, telecom, construction, and product platforms, each scoped and built
            for the job.
          </p>
          <Link href="/contact" className="wa-talk">
            Talk about your project
          </Link>
        </div>
      </header>

      <WorksGallery projects={galleryProjects} />
    </div>
  );
}
