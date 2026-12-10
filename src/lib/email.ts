import "server-only";

import nodemailer from "nodemailer";
import { Resend } from "resend";
import {
  buildEnquiryHtml,
  buildEnquiryPlainText,
  enquirySubject,
} from "@/lib/enquiryEmailFormat";
import { DEFAULT_CONTACT_EMAIL } from "@/lib/utils";
import type { ContactPayload } from "@/lib/validations";

function receiverEmail() {
  return (
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_EMAIL?.trim() ||
    DEFAULT_CONTACT_EMAIL
  );
}

/** Gmail account that owns the App Password (may differ from inbox). */
function smtpUser() {
  return (
    process.env.GMAIL_USER?.trim() ||
    process.env.NEXT_PUBLIC_EMAIL?.trim() ||
    DEFAULT_CONTACT_EMAIL
  );
}

/** From display name = whatever the visitor typed as Full name. */
function formFromName(data: ContactPayload) {
  return data.name.trim().replaceAll('"', "") || "Website visitor";
}

function fromHeader(displayName: string, address: string) {
  return `"${displayName}" <${address}>`;
}

function resendFromAddress() {
  const configured = process.env.RESEND_FROM_EMAIL?.trim();
  if (configured) {
    const match = configured.match(/<([^>]+)>/);
    if (match?.[1]) return match[1].trim();
    if (configured.includes("@")) return configured;
  }
  return "onboarding@resend.dev";
}

async function sendViaGmail(data: ContactPayload) {
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();
  if (!password) {
    throw new Error("GMAIL_NOT_CONFIGURED");
  }

  const user = smtpUser();
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: password },
  });

  const fromName = formFromName(data);
  await transporter.sendMail({
    from: fromHeader(fromName, user),
    to: receiverEmail(),
    replyTo: fromHeader(fromName, data.email),
    subject: enquirySubject(data),
    text: buildEnquiryPlainText(data),
    html: buildEnquiryHtml(data),
  });
}

async function sendViaResend(data: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_NOT_CONFIGURED");
  }

  const fromName = formFromName(data);
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: fromHeader(fromName, resendFromAddress()),
    to: [receiverEmail()],
    replyTo: data.email,
    subject: enquirySubject(data),
    text: buildEnquiryPlainText(data),
    html: buildEnquiryHtml(data),
  });

  if (error) {
    console.error("Resend rejected the contact email.", error);
    throw new Error("EMAIL_SEND_FAILED");
  }
}

/** Gmail SMTP first, then Resend. */
export async function sendContactEmail(data: ContactPayload) {
  if (process.env.GMAIL_APP_PASSWORD?.trim()) {
    await sendViaGmail(data);
    return { provider: "gmail" as const };
  }

  if (process.env.RESEND_API_KEY?.trim()) {
    await sendViaResend(data);
    return { provider: "resend" as const };
  }

  throw new Error("EMAIL_NOT_CONFIGURED");
}
