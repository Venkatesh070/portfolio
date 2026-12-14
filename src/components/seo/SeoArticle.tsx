import Link from "next/link";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { breadcrumbJsonLd, webPageJsonLd, type BreadcrumbItem } from "@/lib/seo";
import { contactHref } from "@/lib/utils";

type SeoArticleProps = {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: string }[];
  related?: { href: string; label: string }[];
  ctaLabel?: string;
  inquiryType?: string;
  breadcrumbs: BreadcrumbItem[];
};

export function SeoArticle({
  path,
  title,
  description,
  h1,
  intro,
  sections,
  related = [],
  ctaLabel = "Start a project",
  inquiryType,
  breadcrumbs,
}: SeoArticleProps) {
  const contactPath = contactHref(inquiryType);

  return (
    <article className="seo-page">
      <PageJsonLd
        data={[
          webPageJsonLd({
            path,
            name: title,
            description,
            breadcrumbs,
          }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />

      <header className="seo-hero">
        <nav className="seo-crumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => {
            const last = index === breadcrumbs.length - 1;
            return (
              <span key={crumb.path}>
                {index > 0 ? <span aria-hidden="true"> / </span> : null}
                {last ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path}>{crumb.name}</Link>
                )}
              </span>
            );
          })}
        </nav>
        <p className="seo-kicker">Venkatesh Thanneeru</p>
        <h1>{h1}</h1>
        <p className="seo-intro">{intro}</p>
        <div className="seo-actions">
          <Link className="seo-primary" href={contactPath}>
            {ctaLabel} <span aria-hidden="true">→</span>
          </Link>
          <Link className="seo-secondary" href="/works">
            View works
          </Link>
        </div>
      </header>

      <div className="seo-body">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        {related.length > 0 ? (
          <section>
            <h2>Related</h2>
            <ul className="seo-related">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="seo-cta-band">
          <h2>Discuss your project</h2>
          <p>
            Tell me what you want to build. I reply with clarifying questions or a suggested way to
            approach the system — for clients in India and internationally.
          </p>
          <p>
            <Link href={contactPath}>{ctaLabel}</Link>
            {" · "}
            <Link href="/projects">Browse projects</Link>
          </p>
        </section>
      </div>
    </article>
  );
}
