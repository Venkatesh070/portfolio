import { projects } from "@/data/projects";
import { WorkStack } from "@/components/sections/WorkStack";

export function Works() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="wk-section scroll-mt-20">
      <div className="wk-wrap">
        <header className="wk-head">
          <h2 id="projects-title">
            Selected works
            <sup>({projects.length})</sup>
          </h2>
          <p>Retail, real estate, fintech, telecom, and product platforms.</p>
        </header>
        <WorkStack projects={projects} />
      </div>
    </section>
  );
}
