import "server-only";

import {
  bigQuerySetupHints,
  fetchDailyAnalyticsReport,
  hasReportAlreadySent,
  isBigQueryConfigured,
  markReportSent,
} from "@/lib/analyticsReport/bigquery";
import { formatIstDate } from "@/lib/analyticsReport/dates";
import {
  isReportEmailConfigured,
  sendDailyAnalyticsReportEmail,
} from "@/lib/analyticsReport/sendReportEmail";
import type { ReportBuildResult } from "@/lib/analyticsReport/types";

export async function runDailyAnalyticsReport(options?: {
  reportDate?: string;
  force?: boolean;
}): Promise<ReportBuildResult & { emailed?: boolean; provider?: string; to?: string }> {
  const reportDate = options?.reportDate || formatIstDate();
  const force = Boolean(options?.force);

  if (!isBigQueryConfigured()) {
    return {
      ok: false,
      code: "BIGQUERY_NOT_CONFIGURED",
      message:
        "BigQuery export is required for visitor-level daily reports. Firebase client dashboards alone cannot power this email.",
      setupHints: bigQuerySetupHints(),
    };
  }

  if (!force && (await hasReportAlreadySent(reportDate))) {
    return {
      ok: false,
      code: "ALREADY_SENT",
      message: `Report for ${reportDate} was already sent. Pass force=1 to resend.`,
    };
  }

  try {
    const report = await fetchDailyAnalyticsReport(reportDate);

    if (!isReportEmailConfigured()) {
      return {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Report was built from BigQuery, but no email provider is configured (GMAIL_APP_PASSWORD or RESEND_API_KEY).",
        setupHints: [
          "Set REPORT_EMAIL_TO to the inbox that should receive the daily report.",
          "Reuse GMAIL_APP_PASSWORD + GMAIL_USER, or RESEND_API_KEY + REPORT_EMAIL_FROM.",
        ],
      };
    }

    const sent = await sendDailyAnalyticsReportEmail(report);
    await markReportSent(reportDate);

    return {
      ok: true,
      report,
      source: "bigquery",
      emailed: true,
      provider: sent.provider,
      to: sent.to,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN";
    if (message === "BIGQUERY_QUERY_FAILED") {
      return {
        ok: false,
        code: "BIGQUERY_QUERY_FAILED",
        message:
          "BigQuery query failed. Confirm dataset/table names, service-account permissions, and that Analytics export tables exist.",
        setupHints: bigQuerySetupHints(),
      };
    }
    if (message === "EMAIL_NOT_CONFIGURED") {
      return {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message: "Email provider is not configured.",
      };
    }
    console.error("[analytics-report] Unexpected failure.", error);
    return {
      ok: false,
      code: "UNKNOWN",
      message: message || "Unexpected analytics report failure.",
    };
  }
}
