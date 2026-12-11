import "server-only";

import nodemailer from "nodemailer";
import { Resend } from "resend";
import {
  buildDailyAnalyticsEmailHtml,
  buildDailyAnalyticsEmailText,
} from "@/lib/analyticsReport/emailHtml";
import { formatReportDateLabel } from "@/lib/analyticsReport/dates";
import type { DailyAnalyticsReport } from "@/lib/analyticsReport/types";
import { DEFAULT_CONTACT_EMAIL } from "@/lib/utils";

function reportTo() {
  return (
    process.env.REPORT_EMAIL_TO?.trim() ||
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_EMAIL?.trim() ||
    DEFAULT_CONTACT_EMAIL
  );
}

function reportFromAddress() {
  return (
    process.env.REPORT_EMAIL_FROM?.trim() ||
    process.env.GMAIL_USER?.trim() ||
    process.env.RESEND_FROM_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_EMAIL?.trim() ||
    DEFAULT_CONTACT_EMAIL
  );
}

function fromHeader(address: string) {
  return `"Portfolio Analytics" <${address}>`;
}

function resendFromAddress() {
  const configured = reportFromAddress();
  const match = configured.match(/<([^>]+)>/);
  if (match?.[1]) return match[1].trim();
  if (configured.includes("@")) return configured;
  return "onboarding@resend.dev";
}

export function isReportEmailConfigured() {
  return Boolean(
    process.env.GMAIL_APP_PASSWORD?.trim() || process.env.RESEND_API_KEY?.trim(),
  );
}

export async function sendDailyAnalyticsReportEmail(report: DailyAnalyticsReport) {
  if (!isReportEmailConfigured()) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const subject = `Daily Portfolio Analytics Report – ${formatReportDateLabel(report.summary.reportDate)}`;
  const html = buildDailyAnalyticsEmailHtml(report);
  const text = buildDailyAnalyticsEmailText(report);
  const to = reportTo();

  if (process.env.GMAIL_APP_PASSWORD?.trim()) {
    const user =
      process.env.GMAIL_USER?.trim() ||
      process.env.REPORT_EMAIL_FROM?.trim() ||
      DEFAULT_CONTACT_EMAIL;
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, "").trim(),
      },
    });

    await transporter.sendMail({
      from: fromHeader(user),
      to,
      subject,
      text,
      html,
    });
    return { provider: "gmail" as const, to, subject };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) throw new Error("EMAIL_NOT_CONFIGURED");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: fromHeader(resendFromAddress()),
    to: [to],
    subject,
    text,
    html,
  });

  if (error) {
    console.error("[analytics-report] Resend failed.", error);
    throw new Error("EMAIL_SEND_FAILED");
  }

  return { provider: "resend" as const, to, subject };
}
