import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { TechTags } from "@/components/ui/TechTags";
import type { Project } from "@/types";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025]">
      <div className="grid lg:grid-cols-2">
        <div className="border-b border-white/10 bg-[#090f1c] p-4 sm:p-8 lg:border-r lg:border-b-0">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? `${project.name} product screenshot`}
              width={1400}
              height={900}
              className="h-auto w-full rounded-2xl border border-white/10"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          ) : (
            <ProjectMockup variant={project.mockup} />
          )}
        </div>
        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <p className="font-mono text-xs tracking-[0.2em] text-cyan">PROJECT {number}</p>
          <h3 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-4 text-base leading-7 text-muted">{project.summary}</p>
          <div className="mt-6 space-y-4 text-sm leading-6">
            <p>
              <span className="text-foreground">Problem. </span>
              <span className="text-muted">{project.problem}</span>
            </p>
            <p>
              <span className="text-foreground">Approach. </span>
              <span className="text-muted">{project.approach}</span>
            </p>
          </div>
          <div className="mt-6">
            <TechTags items={project.technologies} />
          </div>
          <Link
            href={`/works?from=case#work-${project.slug}`}
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright"
          >
            View case study
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
