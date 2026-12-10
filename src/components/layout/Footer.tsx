import { cacheLife } from "next/cache";
import { navigation } from "@/data/navigation";
import {
  getPublicContacts,
  isEmail,
  isHttpUrl,
  site,
  whatsappHref,
} from "@/lib/utils";

async function copyrightYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();
  const contacts = getPublicContacts();
  const links = [
    contacts.email && isEmail(contacts.email)
      ? { label: "Email", href: `mailto:${contacts.email}` }
      : null,
    contacts.whatsapp
      ? { label: "WhatsApp", href: whatsappHref(contacts.whatsapp) }
      : null,
    isHttpUrl(contacts.linkedin)
      ? { label: "LinkedIn", href: contacts.linkedin }
      : null,
    isHttpUrl(contacts.github) ? { label: "GitHub", href: contacts.github } : null,
  ].filter((link): link is { label: string; href: string } => link !== null);

  return (
    <footer className="border-t border-black/10 bg-[#f4f2ee] pb-16 text-[#0e0e0e]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-sm font-medium tracking-[0.18em]">
            VENKATESH<span className="text-accent">.</span>
          </p>
          <p className="mt-3 text-base font-medium text-foreground">{site.name}</p>
          <p className="mt-1 text-sm text-muted">Freelance Mobile & Web Developer</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
            {site.availability}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-medium text-foreground">Navigate</p>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`/#${item.id}`} className="text-sm text-muted hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-medium text-foreground">Connect</p>
          {links.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-foreground"
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-faint">
              Contact links appear here once they are set in the environment variables.
            </p>
          )}
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="border-t border-black/10 pt-6 text-sm text-faint">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
