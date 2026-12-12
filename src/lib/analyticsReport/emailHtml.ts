import "server-only";

import {
  formatReportDateLabel,
  formatVisitStamp,
  REPORT_TIMEZONE,
} from "@/lib/analyticsReport/dates";
import type { DailyAnalyticsReport } from "@/lib/analyticsReport/types";

function yesNo(value: boolean) {
  return value ? "Yes" : "No";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function card(label: string, value: string | number) {
  return `
    <td style="padding:8px;">
      <div style="background:#f7f4ef;border:1px solid #ebe6de;border-radius:14px;padding:14px 16px;min-width:120px;">
        <div style="color:#8a8379;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(label)}</div>
        <div style="margin-top:8px;color:#171513;font-size:22px;font-weight:800;letter-spacing:-0.03em;">${escapeHtml(String(value))}</div>
      </div>
    </td>
  `;
}

export function buildDailyAnalyticsEmailHtml(report: DailyAnalyticsReport) {
  const { summary, visitors } = report;
  const dateLabel = formatReportDateLabel(summary.reportDate);

  const summaryRows = [
    [
      card("Unique visitors", summary.totalUniqueVisitors),
      card("New visitors", summary.newVisitors),
      card("Returning", summary.returningVisitors),
      card("Sessions", summary.totalSessions),
    ].join(""),
    [
      card("Page views", summary.totalPageViews),
      card("Project views", summary.totalProjectViews),
      card("Contact CTA", summary.contactCtaClicks),
      card("Email CTA", summary.emailCtaClicks),
    ].join(""),
    [
      card("WhatsApp CTA", summary.whatsappCtaClicks),
      card("Start project CTA", summary.startProjectCtaClicks),
      card("Timezone", REPORT_TIMEZONE),
      card("Report date", dateLabel),
    ].join(""),
  ];

  const bodyRows =
    visitors.length === 0
      ? `<tr><td colspan="14" style="padding:18px;color:#6b655c;">No visitors recorded for this day in BigQuery export yet.</td></tr>`
      : visitors
          .map((visitor) => {
            const projects =
              visitor.projectsViewed.length > 0
                ? escapeHtml(visitor.projectsViewed.join(", "))
                : "—";
            return `
              <tr>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;white-space:nowrap;">${escapeHtml(visitor.visitorId)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;">${escapeHtml(visitor.visitorName)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;white-space:nowrap;">${escapeHtml(visitor.ipAddress)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;">${escapeHtml(visitor.deviceName)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;">${escapeHtml(visitor.deviceModel)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;white-space:nowrap;">${escapeHtml(formatVisitStamp(visitor.firstVisitAt))}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;white-space:nowrap;">${escapeHtml(formatVisitStamp(visitor.lastVisitAt))}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;text-align:right;">${visitor.totalVisits}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;text-align:right;">${visitor.pagesViewed}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;">${projects}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;text-align:center;">${yesNo(visitor.contactClicked)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;text-align:center;">${yesNo(visitor.emailClicked)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;text-align:center;">${yesNo(visitor.whatsappClicked)}</td>
                <td style="padding:12px 10px;border-bottom:1px solid #efeae3;text-align:center;">${yesNo(visitor.startProjectClicked)}</td>
              </tr>
            `;
          })
          .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#efebe4;font-family:Arial,Helvetica,sans-serif;color:#171513;">
    <div style="max-width:1100px;margin:0 auto;padding:28px 16px;">
      <div style="background:#171513;color:#fff;border-radius:22px;padding:28px 24px;">
        <div style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#ff8a4c;">Portfolio analytics</div>
        <h1 style="margin:10px 0 0;font-size:28px;line-height:1.15;letter-spacing:-0.03em;">Daily visitor report</h1>
        <p style="margin:10px 0 0;color:rgba(255,255,255,0.72);font-size:14px;">
          ${escapeHtml(dateLabel)} · ${REPORT_TIMEZONE} · Sessions counted separately from page views
        </p>
      </div>

      <div style="margin-top:18px;background:#fff;border-radius:22px;padding:18px;border:1px solid #e7e1d7;">
        <h2 style="margin:0 0 12px;font-size:16px;">Daily summary</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          ${summaryRows.map((row) => `<tr>${row}</tr>`).join("")}
        </table>
      </div>

      <div style="margin-top:18px;background:#fff;border-radius:22px;padding:18px;border:1px solid #e7e1d7;overflow:auto;">
        <h2 style="margin:0 0 12px;font-size:16px;">Visitor details</h2>
        <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:12px;min-width:1360px;">
          <thead>
            <tr style="background:#171513;color:#fff;">
              <th align="left" style="padding:12px 10px;">Visitor ID</th>
              <th align="left" style="padding:12px 10px;">Visitor Name</th>
              <th align="left" style="padding:12px 10px;">IP Address</th>
              <th align="left" style="padding:12px 10px;">Device Name</th>
              <th align="left" style="padding:12px 10px;">Device Model</th>
              <th align="left" style="padding:12px 10px;">First Visit (Date &amp; Time)</th>
              <th align="left" style="padding:12px 10px;">Last Visit (Date &amp; Time)</th>
              <th align="right" style="padding:12px 10px;">Total Visits</th>
              <th align="right" style="padding:12px 10px;">Pages Viewed</th>
              <th align="left" style="padding:12px 10px;">Projects Viewed</th>
              <th align="center" style="padding:12px 10px;">Contact Clicked</th>
              <th align="center" style="padding:12px 10px;">Email Clicked</th>
              <th align="center" style="padding:12px 10px;">WhatsApp Clicked</th>
              <th align="center" style="padding:12px 10px;">Start Project Clicked</th>
            </tr>
          </thead>
          <tbody>
            ${bodyRows}
          </tbody>
        </table>
        <p style="margin:14px 0 0;color:#8a8379;font-size:12px;">
          Visitor IDs are anonymous labels mapped from Firebase <code>user_pseudo_id</code>. Visitor name is shown only when the person entered it on the contact form; otherwise the row stays Anonymous.
        </p>
      </div>
    </div>
  </body>
</html>`;
}

export function buildDailyAnalyticsEmailText(report: DailyAnalyticsReport) {
  const { summary, visitors } = report;
  const dateLabel = formatReportDateLabel(summary.reportDate);
  const lines = [
    `Daily Portfolio Analytics Report – ${dateLabel}`,
    `Timezone: ${REPORT_TIMEZONE}`,
    "",
    `Unique visitors: ${summary.totalUniqueVisitors}`,
    `New visitors: ${summary.newVisitors}`,
    `Returning visitors: ${summary.returningVisitors}`,
    `Sessions/visits: ${summary.totalSessions}`,
    `Page views: ${summary.totalPageViews}`,
    `Project views: ${summary.totalProjectViews}`,
    `Contact CTA: ${summary.contactCtaClicks}`,
    `Email CTA: ${summary.emailCtaClicks}`,
    `WhatsApp CTA: ${summary.whatsappCtaClicks}`,
    `Start project CTA: ${summary.startProjectCtaClicks}`,
    "",
    "Visitor details:",
  ];

  for (const visitor of visitors) {
    lines.push(
      [
        visitor.visitorId,
        `name=${visitor.visitorName}`,
        `ip=${visitor.ipAddress}`,
        `device=${visitor.deviceName}`,
        `model=${visitor.deviceModel}`,
        formatVisitStamp(visitor.firstVisitAt),
        formatVisitStamp(visitor.lastVisitAt),
        `visits=${visitor.totalVisits}`,
        `pages=${visitor.pagesViewed}`,
        `projects=${visitor.projectsViewed.join("|") || "-"}`,
        `contact=${yesNo(visitor.contactClicked)}`,
        `email=${yesNo(visitor.emailClicked)}`,
        `whatsapp=${yesNo(visitor.whatsappClicked)}`,
        `start=${yesNo(visitor.startProjectClicked)}`,
      ].join(" · "),
    );
  }

  if (!visitors.length) {
    lines.push("No visitors recorded for this day in BigQuery export yet.");
  }

  return lines.join("\n");
}
