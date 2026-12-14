import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/Contact";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { Button } from "@/components/ui/Button";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { Container } from "@/components/ui/SectionHeading";
import { PlatformChips } from "@/components/ui/PlatformChips";
import { getProject, projects } from "@/data/projects";
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";
import { CANONICAL_SITE_URL } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return buildPageMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
    ogType: "article",
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const completed = project.features.filter((feature) => feature.status === "completed");
  const planned = project.features.filter((feature) => feature.status === "planned");
  const path = `/projects/${project.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.name, path },
  ];
  const tech = project.technologies.length
    ? project.technologies
    : project.platforms || [];

  return (
    <>
      <PageJsonLd
        data={[
          webPageJsonLd({
            path,
            name: project.name,
            description: project.summary,
            breadcrumbs,
          }),
          breadcrumbJsonLd(breadcrumbs),
          {
            "@type": "CreativeWork",
            "@id": `${absoluteUrl(path)}#project`,
            name: project.name,
            description: project.summary,
            url: absoluteUrl(path),
            creator: { "@id": `${CANONICAL_SITE_URL}/#person` },
            ...(tech.length ? { keywords: tech.join(", ") } : {}),
            ...(project.image
              ? { image: absoluteUrl(project.image) }
              : {}),
          },
        ]}
      />
      <article className="py-12 sm:py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/projects" className="hover:text-foreground">
              Projects
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/works" className="hover:text-foreground">
              Works
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-foreground">{project.name}</span>
          </nav>
          <p className="mt-8 font-mono text-xs tracking-[0.18em] text-accent uppercase">
            Case study
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-[-0.03em] text-balance sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{project.description}</p>
          <PlatformChips className="wk-platforms mt-5" />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Narrative title="Problem" text={project.problem} />
            <Narrative title="Technical approach" text={project.approach} />
            <Narrative title="Contribution" text={project.contribution} />
            <div className="rounded-2xl border border-black/10 bg-white/[0.03] p-5">
              <h2 className="text-sm font-medium text-foreground">Engineering challenges</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            {project.image ? (
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.name} product screenshot`}
                className="h-auto w-full rounded-2xl border border-black/10"
              />
            ) : (
              <ProjectMockup variant={project.mockup} />
            )}
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-medium tracking-tight">Architecture</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              The technical shape of this project. It describes the stack, not a performance result.
            </p>
            <ol className="mt-5 grid gap-3 md:grid-cols-2">
              {project.architecture.map((node, index) => (
                <li key={node.name} className="rounded-2xl border border-black/10 p-4">
                  <p className="font-mono text-xs text-cyan">0{index + 1}</p>
                  <p className="mt-2 font-medium text-foreground">{node.name}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{node.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <FeatureList title="Built" features={completed} />
            {planned.length > 0 ? <FeatureList title="In planning" features={planned} /> : null}
          </div>

          <div className="mt-12">
            <Button href="/contact">Discuss this project</Button>
          </div>
        </Container>
      </article>
      <Contact defaultProjectType={project.inquiryType} interest={project.slug} />
    </>
  );
}

function Narrative({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-2xl border border-black/10 bg-white/[0.03] p-5">
      <h2 className="text-sm font-medium text-foreground">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
    </section>
  );
}

function FeatureList({
  title,
  features,
}: {
  title: string;
  features: { title: string; description: string }[];
}) {
  if (features.length === 0) return null;

  return (
    <section aria-labelledby={`${title}-features`}>
      <h2 id={`${title}-features`} className="text-xl font-medium tracking-tight">
        {title}
      </h2>
      <ul className="mt-4 space-y-4">
        {features.map((feature) => (
          <li key={feature.title} className="border-t border-black/10 pt-4">
            <p className="font-medium text-foreground">{feature.title}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
