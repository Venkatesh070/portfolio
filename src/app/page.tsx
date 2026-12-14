import type { Metadata } from "next";
import { Capabilities } from "@/components/sections/Capabilities";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { WireField } from "@/components/sections/WireField";
import { Works } from "@/components/sections/Works";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { brandKeywords, buildPageMetadata, webPageJsonLd } from "@/lib/seo";
import { CANONICAL_SITE_URL, site } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
  keywords: [...brandKeywords],
});

const homepageFaq = [
  {
    q: "How do I get started?",
    a: "Send a note with what you want to build. I reply with questions or a suggested way to approach the system.",
  },
  {
    q: "What do you build?",
    a: "Mobile apps with React Native or Flutter, web applications with React and Next.js, and backends with Node.js and NestJS.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. The work is remote, with direct communication and a written scope before the build starts.",
  },
  {
    q: "Can you work on an existing application?",
    a: "Yes. That includes bug fixes, performance work, dependency upgrades, and new features on a product that is already live.",
  },
  {
    q: "How is the work scoped?",
    a: "We agree on the scope before development starts. Larger products are broken into a first release rather than an open-ended build.",
  },
];

export default function Home() {
  return (
    <>
      <PageJsonLd
        data={[
          webPageJsonLd({
            path: "/",
            name: site.title,
            description: site.description,
          }),
          {
            "@type": "FAQPage",
            "@id": `${CANONICAL_SITE_URL}/#faq`,
            mainEntity: homepageFaq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          },
        ]}
      />
      <Hero />
      <Intro />
      <Works />
      <Process />
      <Capabilities />
      <Faq />
      <WireField />
    </>
  );
}
