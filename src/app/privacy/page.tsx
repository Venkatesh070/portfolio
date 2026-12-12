import type { Metadata } from "next";
import { LegalDoc, privacySections } from "@/components/legal/LegalDoc";
import { getPublicContacts, isEmail, site } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Privacy policy | ${site.name}`,
  description: "Privacy information for Venkatesh Thanneeru’s portfolio site.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const { email } = getPublicContacts();
  const mail = isEmail(email) ? email : "";

  return (
    <LegalDoc
      kind="privacy"
      title="Privacy policy"
      updated="9 October 2026"
      intro="This policy explains what information this portfolio site may collect, how it is used when you contact me about a project, and the choices you have."
      sections={privacySections(mail)}
    />
  );
}
