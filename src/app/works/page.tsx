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

export default function WorksPage() {
  return (
    <div className="wa-page">
      <header className="wa-hero">
        <div className="wa-hero-title">
          <h1>
            Work
            <sup>({projects.length})</sup>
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

      <WorksGallery projects={projects} />
    </div>
  );
}
