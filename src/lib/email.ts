import "server-only";

import { Resend } from "resend";
import type { ContactPayload } from "@/lib/validations";
import { projectBySlug } from "@/lib/utils";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function row(label: string, value: string) {
  const safe = escapeHtml(value || "—");
  return `<tr>
    <td style="padding:8px 12px 8px 0;color:#5c6b82;vertical-align:top;white-space:nowrap;">${label}</td>
    <td style="padding:8px 0;color:#122033;">${safe}</td>
  </tr>`;
}

export async function sendContactEmail(data: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_RECEIVER_EMAIL?.trim();

  if (!apiKey || !to) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const project = data.interest ? projectBySlug(data.interest) : undefined;
  const subject = project
    ? `Project inquiry about ${project.name} from ${data.name}`
    : `Project inquiry: ${data.projectType} from ${data.name}`;

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Venkatesh Portfolio <onboarding@resend.dev>";

  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "—"}`,
    `Project type: ${data.projectType}`,
    `Budget: ${data.budget || "—"}`,
    `Project: ${project?.name || "—"}`,
    "",
    data.message,
  ].join("\n");

  const html = `<div style="font-family:Inter,Segoe UI,sans-serif;line-height:1.5;">
    <h1 style="font-size:18px;font-weight:600;color:#122033;">New project inquiry</h1>
    <table style="border-collapse:collapse;font-size:14px;">
      ${row("Name", data.name)}
      ${row("Email", data.email)}
      ${row("Company", data.company)}
      ${row("Project type", data.projectType)}
      ${row("Budget", data.budget)}
      ${row("Project", project?.name ?? "")}
    </table>
    <p style="margin:20px 0 8px;color:#5c6b82;font-size:13px;">Project description</p>
    <p style="white-space:pre-wrap;color:#122033;font-size:14px;">${escapeHtml(data.message)}</p>
  </div>`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: data.email,
    subject,
    text,
    html,
  });

  if (error) {
    console.error("Resend rejected the contact email.");
    throw new Error("EMAIL_SEND_FAILED");
  }
}
