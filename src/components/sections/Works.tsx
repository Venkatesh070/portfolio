import Link from "next/link";
import { featuredProjects, projects } from "@/data/projects";
import { WorkStack } from "@/components/sections/WorkStack";

export function Works() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="wk-section scroll-mt-20">
      <div className="wk-wrap">
        <header className="wk-head">
          <h2 id="projects-title">
            Selected <span className="wk-works">WORKS</span>
            <sup>({featuredProjects.length})</sup>
          </h2>
          <div className="wk-head-side">
            <p>Retail, real estate, fintech, telecom, and product platforms.</p>
            <Link href="/works" className="wk-view-all">
              View all
              <span aria-hidden="true">{projects.length}</span>
            </Link>
          </div>
        </header>
        <WorkStack projects={featuredProjects} />
      </div>
    </section>
  );
}
