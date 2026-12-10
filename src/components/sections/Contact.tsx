import { ContactForm, QueryContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FormattedEmail } from "@/components/ui/FormattedEmail";
import {
  getPublicContacts,
  isEmail,
  isHttpUrl,
  whatsappHref,
} from "@/lib/utils";
import type { ProjectType } from "@/types";

export function Contact({
  syncWithQuery = false,
  defaultProjectType = "",
  interest = "",
}: {
  syncWithQuery?: boolean;
  defaultProjectType?: ProjectType | "";
  interest?: string;
}) {
  const contacts = getPublicContacts();
  const email = isEmail(contacts.email) ? contacts.email : "";
  const direct = [
    email
      ? { label: "Email", value: email, href: `mailto:${email}` }
      : null,
    contacts.whatsapp
      ? {
          label: "WhatsApp",
          value: "Message on WhatsApp",
          href: whatsappHref(contacts.whatsapp),
        }
      : null,
    isHttpUrl(contacts.linkedin)
      ? { label: "LinkedIn", value: "View profile", href: contacts.linkedin }
      : null,
    isHttpUrl(contacts.github)
      ? { label: "GitHub", value: "View code", href: contacts.github }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="border-t border-black/10 bg-[#f4f2ee] px-5 py-20 text-[#0e0e0e] sm:px-8 sm:py-28">
      <div id="contact" className="mx-auto grid max-w-6xl scroll-mt-20 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
        <div>
          <p className="text-xs tracking-[0.22em] text-[#5c5854] uppercase">Contact</p>
          <h2 id="contact-title" className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Your next product starts with one short note.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#5c5854]">
            Tell me what you want to build.
            {email ? (
              <>
                {" "}
                Or write to{" "}
                <a className="mail-link" href={`mailto:${email}`}>
                  <FormattedEmail email={email} />
                </a>
              </>
            ) : null}
            {contacts.whatsapp ? (
              <>
                {email ? ", or message me on " : " Or message me on "}
                <WhatsAppLink className="wa-inline" />
              </>
            ) : null}
            .
          </p>
          {direct.length > 0 ? (
            <ul className="mt-8 space-y-2 text-sm">
              {direct.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="underline-offset-4 transition-colors duration-300 hover:underline"
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        </Reveal>
        <div>
          {syncWithQuery ? (
            <QueryContactForm defaultProjectType={defaultProjectType} interest={interest} />
          ) : (
            <ContactForm defaultProjectType={defaultProjectType} interest={interest} />
          )}
        </div>
      </div>
    </section>
  );
}
