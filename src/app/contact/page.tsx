import type { Metadata } from "next";
import { ContactInquiry } from "@/components/contact/ContactInquiry";
import { ContactNext } from "@/components/contact/ContactNext";
import { FormattedEmail } from "@/components/ui/FormattedEmail";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { getPublicContacts, isEmail, site } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description:
    "Tell me about your mobile or web project. A short enquiry, then a clear reply.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { email } = getPublicContacts();
  const mail = isEmail(email) ? email : "";

  return (
    <div className="ct-page">
      <section className="ct-hero">
        <div className="ct-hero-copy">
          <h1>Tell me about the project</h1>
          <p className="ct-hero-lead">
            Four short steps, about two minutes. I read every enquiry myself and reply as promptly
            as I can.
          </p>
          <div className="ct-hero-channels">
            {mail ? (
              <a className="ct-hero-mail" href={`mailto:${mail}`}>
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
