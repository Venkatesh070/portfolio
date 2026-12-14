import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoArticle } from "@/components/seo/SeoArticle";
import { getSeoServicePage } from "@/data/seoPages";
import { buildPageMetadata } from "@/lib/seo";

export function servicePageMetadata(slug: string): Metadata {
  const page = getSeoServicePage(slug);
  if (!page) return {};
  return buildPageMetadata({
    title: page.metaTitle,
    description: page.description,
    path: `/${page.slug}`,
  });
}

export function ServiceLandingPage({ slug }: { slug: string }) {
  const page = getSeoServicePage(slug);
  if (!page) notFound();

  return (
    <SeoArticle
      path={`/${page.slug}`}
      title={page.metaTitle}
      description={page.description}
      h1={page.h1}
      intro={page.intro}
      sections={page.sections}
      related={page.relatedPaths}
      inquiryType={page.inquiryHint}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: page.title, path: `/${page.slug}` },
      ]}
    />
  );
}
