import type { Metadata } from "next";
import { ContactInquiry } from "@/components/contact/ContactInquiry";
import { ContactNext } from "@/components/contact/ContactNext";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { FormattedEmail } from "@/components/ui/FormattedEmail";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/lib/seo";
import { getPublicContacts, isEmail } from "@/lib/utils";

const description =
  "Contact Venkatesh Thanneeru about a web or mobile app project. Short enquiry form with reply by email or WhatsApp for clients in India and internationally.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description,
  path: "/contact",
});

export default function ContactPage() {
  const { email } = getPublicContacts();
  const mail = isEmail(email) ? email : "";
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="ct-page">
      <PageJsonLd
        data={[
          webPageJsonLd({
            path: "/contact",
            name: "Contact",
            description,
            breadcrumbs,
          }),
          breadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <section className="ct-hero">
        <div className="ct-hero-copy">
          <h1>Tell me about the project</h1>
          <p className="ct-hero-lead">
            Four short steps, about two minutes. I read every enquiry myself and reply as promptly
            as I can — whether you need a web application, a mobile app, or both.
          </p>
          <div className="ct-hero-channels">
            {mail ? (
              <a className="ct-hero-mail" href={`mailto:${mail}`} data-analytics="Email" data-analytics-id="email">
                <FormattedEmail email={mail} />
              </a>
            ) : null}
            {mail ? <span className="ct-hero-sep" aria-hidden="true">|</span> : null}
            <WhatsAppLink className="ct-hero-wa" />
          </div>
          <div className="ct-meta">
            <div>
              <span>Where</span>
              <p>Working with clients worldwide, across time zones</p>
            </div>
            <div>
              <span>Reply</span>
              <p>By email or WhatsApp, after I read your note</p>
            </div>
            <div>
              <span>Now</span>
              <p className="ct-meta-avail">
                <i aria-hidden="true" />
                Available for work
              </p>
            </div>
          </div>
        </div>

        <ContactInquiry />
      </section>

      <ContactNext />
    </div>
  );
}
