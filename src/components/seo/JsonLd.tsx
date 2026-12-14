import { skills } from "@/data/skills";
import { CANONICAL_SITE_URL, getPublicContacts, isEmail, isHttpUrl, site } from "@/lib/utils";

export function JsonLd() {
  const contacts = getPublicContacts();
  const sameAs = [contacts.linkedin, contacts.github].filter(isHttpUrl);
  const knowsAbout = skills.flatMap((group) => group.items);
  const phone = contacts.whatsapp.replace(/\D/g, "");
  const siteUrl = contacts.siteUrl || CANONICAL_SITE_URL;
  const personId = `${CANONICAL_SITE_URL}/#person`;
  const websiteId = `${CANONICAL_SITE_URL}/#website`;
  const serviceId = `${CANONICAL_SITE_URL}/#professionalservice`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        jobTitle: site.role,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/venkatesh.jpeg`,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        ...(isEmail(contacts.email) ? { email: contacts.email } : {}),
        ...(phone ? { telephone: `+${phone}` } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        knowsAbout,
        worksFor: {
          "@type": "Organization",
          name: `${site.name} — Freelance Development`,
          url: `${siteUrl}/`,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: `${site.name} — Web & Mobile App Development`,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/venkatesh.jpeg`,
        description: site.description,
        areaServed: ["India", "United States", "United Kingdom", "Europe", "Worldwide"],
        provider: { "@id": personId },
        serviceType: [
          "Web application development",
          "Mobile application development",
          "React development",
          "React Native development",
          "Flutter development",
          "Next.js development",
          "Backend development",
          "SaaS and MVP development",
          "Cloud deployment",
          "Application maintenance",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
