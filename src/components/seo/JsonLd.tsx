import { skills } from "@/data/skills";
import { getPublicContacts, isEmail, isHttpUrl, site } from "@/lib/utils";

export function JsonLd() {
  const contacts = getPublicContacts();
  const sameAs = [contacts.linkedin, contacts.github].filter(isHttpUrl);
  const knowsAbout = skills.flatMap((group) => group.items);
  const phone = contacts.whatsapp.replace(/\D/g, "");

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: site.name,
        jobTitle: site.role,
        url: contacts.siteUrl,
        image: `${contacts.siteUrl}/images/venkatesh.jpeg`,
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
      },
      {
        "@type": "ProfessionalService",
        name: `${site.name} — Freelance Development`,
        url: contacts.siteUrl,
        image: `${contacts.siteUrl}/images/venkatesh.jpeg`,
        description: site.description,
        areaServed: ["Worldwide", "India"],
        provider: {
          "@type": "Person",
          name: site.name,
        },
        serviceType: [
          "Mobile application development",
          "Web application development",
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
