import type { Metadata } from "next";
import Link from "next/link";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { projects } from "@/data/projects";
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const description =
  "Selected web and mobile application projects by Venkatesh Thanneeru — case studies covering product problems, technical approach and contribution across React Native, Flutter, React and Next.js.";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description,
  path: "/projects",
});

export default function ProjectsIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <div className="seo-page">
      <PageJsonLd
        data={[
          webPageJsonLd({
            path: "/projects",
            name: "Projects",
            description,
            breadcrumbs,
          }),
          breadcrumbJsonLd(breadcrumbs),
          {
            "@type": "ItemList",
            name: "Portfolio projects",
            itemListElement: projects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/projects/${project.slug}`),
              name: project.name,
            })),
          },
        ]}
      />

      <header className="seo-hero">
        <nav className="seo-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Projects</span>
        </nav>
        <p className="seo-kicker">Case studies</p>
        <h1>Projects by Venkatesh Thanneeru</h1>
        <p className="seo-intro">
          A crawlable index of web and mobile product work. For the interactive gallery, visit{" "}
          <Link href="/works">Works</Link>. Each case study stays within publicly shareable facts —
          no confidential client material.
        </p>
        <div className="seo-actions">
          <Link className="seo-primary" href="/contact">
            Discuss a project <span aria-hidden="true">→</span>
          </Link>
          <Link className="seo-secondary" href="/works">
            Open works gallery
          </Link>
        </div>
      </header>

      <div className="seo-body">
        <section>
          <h2>All projects</h2>
          <ul className="seo-project-list">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`}>
                  <strong>{project.name}</strong>
                </Link>
                <p>{project.summary}</p>
                {project.platforms?.length || project.technologies.length ? (
                  <p className="seo-tech">
                    {(project.technologies.length
                      ? project.technologies
                      : project.platforms || []
                    ).join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
