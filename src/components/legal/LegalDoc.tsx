import type { ReactNode } from "react";
import Link from "next/link";
import { LegalToc } from "@/components/legal/LegalToc";
import { FormattedEmail } from "@/components/ui/FormattedEmail";
import { getPublicContacts, isEmail, site } from "@/lib/utils";

export type LegalSection = {
  id: string;
  title: string;
  short: string;
  body: ReactNode;
};

type LegalDocProps = {
  kind: "privacy" | "terms";
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalDoc({ kind, title, intro, updated, sections }: LegalDocProps) {
  const { email } = getPublicContacts();
  const mail = isEmail(email) ? email : "";
  const tocItems = sections.map(({ id, title: sectionTitle }) => ({
    id,
    title: sectionTitle,
  }));

  return (
    <div className="lg-page">
      <header className="lg-hero">
        <div className="lg-hero-top">
          <div className="lg-switch" role="tablist" aria-label="Legal documents">
            <Link
              href="/privacy"
              className={kind === "privacy" ? "is-on" : undefined}
              role="tab"
              aria-selected={kind === "privacy"}
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className={kind === "terms" ? "is-on" : undefined}
              role="tab"
              aria-selected={kind === "terms"}
            >
              Terms
            </Link>
          </div>
          <p className="lg-updated">Last updated {updated}</p>
        </div>

        <h1 className="lg-title">{title}</h1>
        <p className="lg-intro">{intro}</p>
      </header>

      <div className="lg-grid">
        <aside className="lg-side">
          <div className="lg-side-inner">
            <p className="lg-side-label">On this page</p>
            <LegalToc items={tocItems} />

            <div className="lg-ask">
              <p>Questions? Email</p>
              {mail ? (
                <a className="mail-link" href={`mailto:${mail}`}>
                  <FormattedEmail email={mail} />
                </a>
              ) : (
                <a href="/contact">Contact</a>
              )}
            </div>
          </div>
        </aside>

        <div className="lg-content">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="lg-block">
              <div className="lg-block-head">
                <span className="lg-num">{String(index + 1).padStart(2, "0")}</span>
                <h2>{section.title}</h2>
              </div>
              <div className="lg-short">
                <p>
                  <strong>In short</strong>
                  <span>{section.short}</span>
                </p>
              </div>
              <div className="lg-body">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function privacySections(mail: string): LegalSection[] {
  return [
    {
      id: "who",
      title: "Who I am",
      short: `I'm ${site.name}, a freelance mobile and web developer based in ${site.location}.`,
      body: (
        <>
          <p>
            This website is my personal portfolio. I work independently with startups, agencies, and
            businesses on mobile apps, web products, APIs, and deployment.
          </p>
          <p>
            If you need to reach me about privacy
            {mail ? (
              <>
                , email <a className="mail-link" href={`mailto:${mail}`}>
                  <FormattedEmail email={mail} />
                </a>.
              </>
            ) : (
              ", use the contact options on the home page."
            )}
          </p>
        </>
      ),
    },
    {
      id: "collect",
      title: "What I collect",
      short: "Only what you send me, plus basic technical data the site needs to run.",
      body: (
        <>
          <p>When you contact me, I may receive:</p>
          <ul>
            <li>Your name, email address, and message content</li>
            <li>Project details you choose to share</li>
            <li>Any files or links you attach or include</li>
          </ul>
          <p>
            The site may also process standard technical data such as IP address, browser type, and
            pages visited when you browse, if hosting or analytics tools record them.
          </p>
        </>
      ),
    },
    {
      id: "use",
      title: "How I use it",
      short: "To reply to you and run this portfolio — not to sell your data.",
      body: (
        <>
          <p>I use contact information to:</p>
          <ul>
            <li>Respond to project inquiries and follow-up questions</li>
            <li>Prepare proposals or scopes you asked for</li>
            <li>Keep a record of conversations about work we discuss</li>
          </ul>
          <p>I do not sell personal information or use it for unrelated marketing lists.</p>
        </>
      ),
    },
    {
      id: "share",
      title: "Who I share it with",
      short: "Only with tools that help me host the site or reply to you.",
      body: (
        <>
          <p>
            Personal information may be processed by providers that host this site, deliver email, or
            run forms — solely to operate the portfolio and respond to messages.
          </p>
          <p>I do not share your details with third parties for their own marketing.</p>
        </>
      ),
    },
    {
      id: "browser",
      title: "Your browser",
      short: "Essential cookies for the site; optional analytics only if enabled.",
      body: (
        <>
          <p>
            The site may use cookies or similar storage required for basic functionality and security.
            If analytics are enabled on this deployment, they help me understand which pages are useful
            — not to build advertising profiles.
          </p>
          <p>You can control cookies through your browser settings.</p>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long I keep it",
      short: "As long as needed to handle your request and any related project work.",
      body: (
        <>
          <p>
            Inquiry emails and messages are kept while they remain relevant to a conversation or
            project. When they are no longer needed, I delete or archive them according to normal
            mailbox practice.
          </p>
        </>
      ),
    },
    {
      id: "rights",
      title: "Your rights",
      short: "You can ask what I hold, or ask me to update or delete it.",
      body: (
        <>
          <p>
            You can request access to the personal information I hold about you from this site, ask
            for a correction, or ask me to delete inquiry records where there is no ongoing need to
            keep them.
          </p>
          <p>
            Write to{" "}
            {mail ? (
              <a className="mail-link" href={`mailto:${mail}`}>
                <FormattedEmail email={mail} />
              </a>
            ) : (
              <a href="/contact">the contact page</a>
            )}{" "}
            and I will respond as promptly as I can.
          </p>
        </>
      ),
    },
  ];
}

export function termsSections(mail: string): LegalSection[] {
  return [
    {
      id: "about",
      title: "About these terms",
      short: "These terms cover how you can use this portfolio site.",
      body: (
        <>
          <p>
            By browsing this website or contacting me about a project, you agree to these terms of
            use. If we start a paid engagement, the written proposal or contract for that project
            takes priority over this page wherever they differ.
          </p>
          <p>
            I may update these terms when the site or the way I work changes. The “Last updated”
            date at the top of this page shows when they were revised.
          </p>
        </>
      ),
    },
    {
      id: "content",
      title: "The content and the work shown",
      short: "The site and the work shown are protected by copyright.",
      body: (
        <>
          <p>
            Design, text, images, case studies, and code on this portfolio are protected. You can
            view and share the site for personal or professional reference, but you may not copy,
            republish, or reuse the materials commercially without permission.
          </p>
          <p>
            Client brands, product names, and third-party assets remain the property of their
            owners. Mentions of those products do not imply endorsement.
          </p>
        </>
      ),
    },
    {
      id: "accuracy",
      title: "Accuracy",
      short: "The content is general information.",
      body: (
        <>
          <p>
            I keep this site as accurate as I can, but the information here is general and not a
            binding offer. Project scope, timeline, and fees are confirmed only in a written quote
            or proposal.
          </p>
        </>
      ),
    },
    {
      id: "links",
      title: "Links to other websites",
      short: "I am not responsible for websites I link to.",
      body: (
        <>
          <p>
            Links to other sites are for convenience. I do not control those websites and am not
            responsible for their content, policies, or availability.
          </p>
        </>
      ),
    },
    {
      id: "questions",
      title: "Questions",
      short: "Write to me.",
      body: (
        <>
          <p>
            If anything on this page is unclear
            {mail ? (
              <>
                , email <a className="mail-link" href={`mailto:${mail}`}>
                  <FormattedEmail email={mail} />
                </a>.
              </>
            ) : (
              ", use the contact options on the home page."
            )}
          </p>
        </>
      ),
    },
  ];
}
