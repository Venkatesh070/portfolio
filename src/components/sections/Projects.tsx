import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";

export function Projects() {
  const [first, second, third] = projects;

  return (
    <section className="bg-[#6d4dff] px-3 py-8 sm:px-6 sm:py-12">
      <div id="projects" className="mx-auto max-w-6xl scroll-mt-24 rounded-[2rem] bg-[#121216] px-5 py-8 text-white sm:rounded-[2.5rem] sm:px-10 sm:py-12">
        <h2 id="projects-title" className="text-5xl font-bold tracking-[-0.045em] sm:text-6xl">
          Projects<span className="text-[#7c5cff]">.</span>
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-[#a1a1aa]">
          Product engineering across mobile, education systems, and cloud-hosted web platforms.
        </p>
        {first && second && third ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="grid gap-4">
              <ProjectTile project={first} />
              <ProjectTile project={second} />
            </div>
            <ProjectTile project={third} tall />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectTile({
  project,
  tall = false,
}: {
  project: (typeof projects)[number];
  tall?: boolean;
}) {
  return (
    <Link
      href={`/works?from=case#work-${project.slug}`}
      className="block overflow-hidden rounded-3xl bg-[#1b1b22] p-3 transition hover:bg-[#22222c]"
    >
      <div className={tall ? "min-h-[280px]" : "min-h-[180px]"}>
        <ProjectMockup variant={project.mockup} />
      </div>
      <div className="px-2 pt-3 pb-2">
        <p className="text-lg font-semibold">{project.name}</p>
        <p className="mt-1 text-sm leading-6 text-[#a1a1aa]">{project.summary}</p>
      </div>
    </Link>
  );
}
