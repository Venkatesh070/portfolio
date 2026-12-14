import type { Metadata } from "next";
import { LegalDoc, termsSections } from "@/components/legal/LegalDoc";
import { buildPageMetadata } from "@/lib/seo";
import { getPublicContacts, isEmail } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of use",
  description: "Terms of use for Venkatesh Thanneeru’s portfolio and freelance engagements.",
  path: "/terms",
});

export default function TermsPage() {
  const { email } = getPublicContacts();
  const mail = isEmail(email) ? email : "";

  return (
    <LegalDoc
      kind="terms"
      title="Terms of use"
      updated="9 October 2026"
      intro="These terms explain how you can use this portfolio website and how freelance project work is usually agreed. The written proposal for your project always takes priority."
      sections={termsSections(mail)}
    />
  );
}
