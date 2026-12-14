import type { Metadata } from "next";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { WorksGallery } from "@/components/works/WorksGallery";
import { WorksHero } from "@/components/works/WorksHero";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";

const description =
  "Interactive portfolio gallery of web and mobile products by Venkatesh Thanneeru across retail, real estate, fintech, telecom and platforms.";

export const metadata: Metadata = buildPageMetadata({
  title: "Works",
  description,
  path: "/works",
});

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
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Works", path: "/works" },
  ];

  return (
    <div className="wa-page">
      <PageJsonLd
        data={[
          webPageJsonLd({
            path: "/works",
            name: "Works",
            description,
            breadcrumbs,
          }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <WorksHero count={galleryProjects.length} />
      <WorksGallery projects={galleryProjects} />
    </div>
  );
}
