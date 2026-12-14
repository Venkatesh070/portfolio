import type { Metadata } from "next";
import { SeoArticle } from "@/components/seo/SeoArticle";
import { buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/utils";

const description =
  "About Venkatesh Thanneeru — a Web and Mobile App Developer in Hyderabad, India, building modern web applications and cross-platform mobile apps for startups, agencies and businesses worldwide.";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description,
  path: "/about",
  ogType: "profile",
});

export default function AboutPage() {
  return (
    <SeoArticle
      path="/about"
      title="About"
      description={description}
      h1="About Venkatesh Thanneeru"
      intro={`${site.name} is a ${site.role} based in ${site.locationDetail}. I build web applications and cross-platform mobile products for startups, agencies, recruiters and businesses — including remote clients in India, the United States, the United Kingdom, Europe and further afield.`}
      sections={[
        {
          heading: "What I do",
          body: "I engineer modern web applications with React and Next.js, cross-platform mobile apps with React Native or Flutter, and the Node.js APIs and cloud deployment work that keep those products running. Engagements stay scoped in writing before development starts.",
        },
        {
          heading: "How I work",
          body: "Clients get direct communication with the person writing the code. Larger products are broken into a first release rather than an open-ended build. I also take on existing applications for bug fixes, performance work, dependency upgrades and new features.",
        },
        {
          heading: "Experience on this site",
          body: "The Works and Projects pages collect case studies from retail, real estate, fintech, telecom, research and other product contexts. Each case study describes the problem, approach and contribution without inventing metrics or confidential client details.",
        },
        {
          heading: "Get in touch",
          body: "If you need a Web and Mobile App Developer for a new product, an MVP or maintenance on a live system, use the contact form or reach out by email or WhatsApp. I reply after reading your note.",
        },
      ]}
      related={[
        { href: "/web-development", label: "Web development" },
        { href: "/mobile-app-development", label: "Mobile app development" },
        { href: "/projects", label: "Projects" },
        { href: "/works", label: "Works gallery" },
        { href: "/contact", label: "Contact" },
      ]}
      ctaLabel="Start a conversation"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]}
    />
  );
}
