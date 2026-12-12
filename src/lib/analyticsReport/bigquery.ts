import "server-only";

import { BigQuery } from "@google-cloud/bigquery";
import { reportingWindow, toTableSuffix } from "@/lib/analyticsReport/dates";
import type { DailyAnalyticsReport, VisitorReportRow } from "@/lib/analyticsReport/types";

function projectId() {
  return (
    process.env.GOOGLE_CLOUD_PROJECT_ID?.trim() ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() ||
    ""
  );
}

function datasetId() {
  return process.env.BIGQUERY_DATASET?.trim() || "";
}

function eventsTable() {
  return process.env.BIGQUERY_TABLE?.trim() || "events";
}

export function isBigQueryConfigured() {
  return Boolean(
    projectId() &&
      datasetId() &&
      (process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim() ||
        process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim()),
  );
}

export function bigQuerySetupHints() {
  return [
    "Firebase Console → Project settings → Integrations → BigQuery: enable Google Analytics export (daily + streaming).",
    "Confirm tables exist: analytics_XXXXXX.events_YYYYMMDD and optionally events_intraday_YYYYMMDD.",
    "Set BIGQUERY_DATASET to that dataset id (example: analytics_123456789).",
    "Set BIGQUERY_TABLE=events unless your export uses a different base name.",
    "Create a GCP service account with BigQuery Job User + BigQuery Data Viewer on the dataset.",
    "Set GOOGLE_CLOUD_PROJECT_ID and GOOGLE_SERVICE_ACCOUNT_JSON (raw JSON) as server env vars — never NEXT_PUBLIC_*.",
    "Set CRON_SECRET, REPORT_EMAIL_TO, and keep GMAIL_APP_PASSWORD or RESEND_API_KEY for sending.",
  ];
}

function getBigQueryClient() {
  const json = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (json) {
    const credentials = JSON.parse(json) as {
      client_email: string;
      private_key: string;
      project_id?: string;
    };
    return new BigQuery({
      projectId: projectId() || credentials.project_id,
      credentials: {
        client_email: credentials.client_email,
        private_key: credentials.private_key.replace(/\\n/g, "\n"),
      },
    });
  }

  // Local fallback: path to downloaded key file
  const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
  if (keyFile) {
    return new BigQuery({
      projectId: projectId(),
      keyFilename: keyFile,
    });
  }

  return new BigQuery({ projectId: projectId() });
}

function epString(alias: string, key: string) {
  return `(SELECT value.string_value FROM UNNEST(${alias}.event_params) WHERE key = '${key}' LIMIT 1)`;
}

function epInt(alias: string, key: string) {
  return `(SELECT value.int_value FROM UNNEST(${alias}.event_params) WHERE key = '${key}' LIMIT 1)`;
}

export async function fetchDailyAnalyticsReport(
  reportDate: string,
): Promise<DailyAnalyticsReport> {
  if (!isBigQueryConfigured()) {
    throw new Error("BIGQUERY_NOT_CONFIGURED");
  }

  const bigquery = getBigQueryClient();
  const project = projectId();
  const dataset = datasetId();
  const table = eventsTable();
  const { dayStart, dayEnd, startSuffix, endSuffix } = reportingWindow(reportDate);

  const historyStartDate = new Date(`${reportDate}T12:00:00+05:30`);
  historyStartDate.setUTCDate(historyStartDate.getUTCDate() - 400);
  const historyStart = toTableSuffix(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(historyStartDate),
  );

  const fqDaily = `\`${project}.${dataset}.${table}_*\``;
  const fqIntraday = `\`${project}.${dataset}.${table}_intraday_*\``;

  const query = `
    WITH bound AS (
      SELECT
        user_pseudo_id,
        event_name,
        event_timestamp,
        event_params,
        user_properties,
        device,
        DATETIME(TIMESTAMP_MICROS(event_timestamp), 'Asia/Kolkata') AS event_ist
      FROM ${fqDaily}
      WHERE REGEXP_CONTAINS(_TABLE_SUFFIX, r'^[0-9]{8}$')
        AND _TABLE_SUFFIX BETWEEN @history_start AND @end_suffix
        AND user_pseudo_id IS NOT NULL

      UNION ALL

      SELECT
        user_pseudo_id,
        event_name,
        event_timestamp,
        event_params,
        user_properties,
        device,
        DATETIME(TIMESTAMP_MICROS(event_timestamp), 'Asia/Kolkata') AS event_ist
      FROM ${fqIntraday}
      WHERE REGEXP_CONTAINS(_TABLE_SUFFIX, r'^[0-9]{8}$')
        AND _TABLE_SUFFIX BETWEEN @start_suffix AND @end_suffix
        AND user_pseudo_id IS NOT NULL
    ),
    day_events AS (
      SELECT
        b.*,
        ${epInt("b", "ga_session_id")} AS session_id,
        ${epString("b", "project_name")} AS project_name,
        ${epString("b", "cta_type")} AS cta_type,
        ${epString("b", "ip_address")} AS ip_address,
        ${epString("b", "device_name")} AS custom_device_name,
        ${epString("b", "device_model")} AS custom_device_model,
        COALESCE(
          NULLIF(TRIM(${epString("b", "visitor_name")}), ''),
          NULLIF(TRIM((SELECT value.string_value FROM UNNEST(b.user_properties) WHERE key = 'visitor_name' LIMIT 1)), '')
        ) AS visitor_name,
        NULLIF(TRIM(IFNULL(b.device.mobile_brand_name, '')), '') AS device_brand,
        NULLIF(TRIM(IFNULL(b.device.mobile_model_name, '')), '') AS device_model,
        NULLIF(TRIM(IFNULL(b.device.operating_system, '')), '') AS device_os,
        NULLIF(TRIM(IFNULL(b.device.operating_system_version, '')), '') AS device_os_version,
        NULLIF(TRIM(IFNULL(b.device.category, '')), '') AS device_category,
        NULLIF(TRIM(IFNULL(b.device.web_info.browser, '')), '') AS device_browser
      FROM bound b
      WHERE b.event_ist >= DATETIME(@day_start)
        AND b.event_ist < DATETIME(@day_end)
    ),
    first_seen AS (
      SELECT
        user_pseudo_id,
        MIN(event_ist) AS first_seen_ist
      FROM bound
      GROUP BY user_pseudo_id
    ),
    known_names AS (
      SELECT
        user_pseudo_id,
        ARRAY_AGG(NULLIF(TRIM(visitor_name), '') IGNORE NULLS ORDER BY event_timestamp DESC LIMIT 1)[SAFE_OFFSET(0)] AS visitor_name
      FROM (
        SELECT
          user_pseudo_id,
          event_timestamp,
          COALESCE(
            NULLIF(TRIM(${epString("b", "visitor_name")}), ''),
            NULLIF(TRIM((SELECT value.string_value FROM UNNEST(b.user_properties) WHERE key = 'visitor_name' LIMIT 1)), '')
          ) AS visitor_name
        FROM bound b
      )
      GROUP BY user_pseudo_id
    ),
    visitor_day AS (
      SELECT
        d.user_pseudo_id,
        MIN(d.event_ist) AS first_visit_ist,
        MAX(d.event_ist) AS last_visit_ist,
        COUNT(DISTINCT IFNULL(CAST(d.session_id AS STRING), CAST(d.event_timestamp AS STRING))) AS total_visits,
        COUNTIF(d.event_name = 'page_view') AS pages_viewed,
        COUNTIF(d.event_name = 'project_view') AS project_view_events,
        COUNTIF(
          d.event_name = 'contact_click'
          OR (d.event_name = 'select_content' AND d.cta_type = 'contact')
        ) AS contact_clicks,
        COUNTIF(
          d.event_name = 'email_click'
          OR d.cta_type = 'email'
        ) AS email_clicks,
        COUNTIF(
          d.event_name = 'whatsapp_click'
          OR d.cta_type = 'whatsapp'
        ) AS whatsapp_clicks,
        COUNTIF(
          d.event_name = 'start_project_click'
          OR d.cta_type = 'start_project'
        ) AS start_project_clicks,
        ARRAY_AGG(DISTINCT IF(d.event_name = 'project_view', d.project_name, NULL) IGNORE NULLS) AS projects_viewed,
        ARRAY_AGG(NULLIF(d.ip_address, 'unknown') IGNORE NULLS ORDER BY d.event_timestamp DESC LIMIT 1)[SAFE_OFFSET(0)] AS ip_address,
        ARRAY_AGG(NULLIF(TRIM(d.visitor_name), '') IGNORE NULLS ORDER BY d.event_timestamp DESC LIMIT 1)[SAFE_OFFSET(0)] AS visitor_name,
        ARRAY_AGG(
          COALESCE(
            NULLIF(TRIM(d.custom_device_name), ''),
            NULLIF(TRIM(CONCAT(
              IFNULL(d.device_brand, ''),
              ' ',
              IFNULL(COALESCE(d.device_model, d.device_os), ''),
              IF(d.device_browser IS NULL, '', CONCAT(' · ', d.device_browser))
            )), ''),
            d.device_os,
            d.device_category
          )
          IGNORE NULLS
          ORDER BY d.event_timestamp DESC
          LIMIT 1
        )[SAFE_OFFSET(0)] AS device_name,
        ARRAY_AGG(
          COALESCE(
            NULLIF(TRIM(d.custom_device_model), ''),
            NULLIF(TRIM(CONCAT(
              IFNULL(d.device_model, ''),
              IF(d.device_model IS NOT NULL AND d.device_os_version IS NOT NULL, ' · ', ''),
              IFNULL(d.device_os_version, ''),
              IF(d.device_browser IS NULL, '', CONCAT(' · ', d.device_browser))
            )), ''),
            d.device_browser,
            d.device_category
          )
          IGNORE NULLS
          ORDER BY d.event_timestamp DESC
          LIMIT 1
        )[SAFE_OFFSET(0)] AS device_model
      FROM day_events d
      GROUP BY d.user_pseudo_id
    )
    SELECT
      v.user_pseudo_id AS userPseudoId,
      CAST(v.first_visit_ist AS STRING) AS firstVisitIst,
      CAST(v.last_visit_ist AS STRING) AS lastVisitIst,
      v.total_visits AS totalVisits,
      v.pages_viewed AS pagesViewed,
      v.project_view_events AS projectViewEvents,
      v.contact_clicks AS contactClicks,
      v.email_clicks AS emailClicks,
      v.whatsapp_clicks AS whatsappClicks,
      v.start_project_clicks AS startProjectClicks,
      v.projects_viewed AS projectsViewed,
      v.ip_address AS ipAddress,
      COALESCE(NULLIF(TRIM(v.visitor_name), ''), k.visitor_name) AS visitorName,
      v.device_name AS deviceName,
      v.device_model AS deviceModel,
      CAST(f.first_seen_ist AS STRING) AS firstSeenIst,
      (
        DATE(f.first_seen_ist) >= DATE(@day_start)
        AND DATE(f.first_seen_ist) < DATE(@day_end)
      ) AS isNewVisitor
    FROM visitor_day v
    LEFT JOIN first_seen f USING (user_pseudo_id)
    LEFT JOIN known_names k USING (user_pseudo_id)
    ORDER BY v.first_visit_ist ASC
  `;

  const params = {
    day_start: dayStart,
    day_end: dayEnd,
    start_suffix: startSuffix,
    end_suffix: endSuffix,
    history_start: historyStart,
  };
  const location = process.env.BIGQUERY_LOCATION?.trim() || undefined;

  const dailyOnlyQuery = query.replace(
    /UNION ALL[\s\S]*?AND user_pseudo_id IS NOT NULL/,
    "",
  );

  try {
    let rows: Array<Record<string, unknown>>;
    try {
      const [result] = await bigquery.query({ query, params, location });
      rows = result as Array<Record<string, unknown>>;
    } catch (intradayError) {
      console.warn(
        "[analytics-report] Full daily+intraday query failed; retrying daily export only.",
        intradayError,
      );
      const [result] = await bigquery.query({
        query: dailyOnlyQuery,
        params,
        location,
      });
      rows = result as Array<Record<string, unknown>>;
    }

    const visitors: VisitorReportRow[] = rows.map(
      (row, index) => {
        const projects = Array.isArray(row.projectsViewed)
          ? row.projectsViewed.filter(
              (item): item is string => typeof item === "string" && item.length > 0,
            )
          : [];

        return {
          visitorId: `Visitor ${String(index + 1).padStart(3, "0")}`,
          userPseudoId: String(row.userPseudoId || ""),
          visitorName: String(row.visitorName || row.visitorname || "").trim() || "Anonymous",
          ipAddress: String(row.ipAddress || row.ipaddress || "").trim() || "Not recorded",
          deviceName: String(row.deviceName || row.devicename || "").trim() || "Unknown device",
          deviceModel: String(row.deviceModel || row.devicemodel || "").trim() || "Unknown model",
          firstVisitAt: new Date(String(row.firstVisitIst)),
          lastVisitAt: new Date(String(row.lastVisitIst)),
          totalVisits: Number(row.totalVisits || 0),
          pagesViewed: Number(row.pagesViewed || 0),
          projectsViewed: [...new Set(projects)],
          contactClicked: Number(row.contactClicks || 0) > 0,
          emailClicked: Number(row.emailClicks || 0) > 0,
          whatsappClicked: Number(row.whatsappClicks || 0) > 0,
          startProjectClicked: Number(row.startProjectClicks || 0) > 0,
          isNewVisitor: Boolean(row.isNewVisitor),
        };
      },
    );

    return {
      summary: {
        reportDate,
        timezone: "Asia/Kolkata",
        totalUniqueVisitors: visitors.length,
        newVisitors: visitors.filter((visitor) => visitor.isNewVisitor).length,
        returningVisitors: visitors.filter((visitor) => !visitor.isNewVisitor).length,
        totalSessions: visitors.reduce((sum, visitor) => sum + visitor.totalVisits, 0),
        totalPageViews: visitors.reduce((sum, visitor) => sum + visitor.pagesViewed, 0),
        totalProjectViews: visitors.reduce(
          (sum, visitor) => sum + visitor.projectsViewed.length,
          0,
        ),
        contactCtaClicks: visitors.filter((visitor) => visitor.contactClicked).length,
        emailCtaClicks: visitors.filter((visitor) => visitor.emailClicked).length,
        whatsappCtaClicks: visitors.filter((visitor) => visitor.whatsappClicked).length,
        startProjectCtaClicks: visitors.filter((visitor) => visitor.startProjectClicked).length,
      },
      visitors,
    };
  } catch (error) {
    console.error("[analytics-report] BigQuery query failed.", error);
    throw new Error("BIGQUERY_QUERY_FAILED");
  }
}

export async function hasReportAlreadySent(reportDate: string) {
  if (!isBigQueryConfigured()) return false;
  const dataset = process.env.BIGQUERY_REPORT_LOG_DATASET?.trim() || datasetId();
  const table = process.env.BIGQUERY_REPORT_LOG_TABLE?.trim() || "portfolio_daily_report_log";
  const project = projectId();
  const bigquery = getBigQueryClient();

  try {
    const [rows] = await bigquery.query({
      query: `
        SELECT report_date
        FROM \`${project}.${dataset}.${table}\`
        WHERE report_date = @report_date
        LIMIT 1
      `,
      params: { report_date: reportDate },
    });
    return (rows as unknown[]).length > 0;
  } catch {
    return false;
  }
}

export async function markReportSent(reportDate: string) {
  if (!isBigQueryConfigured()) return;
  const dataset = process.env.BIGQUERY_REPORT_LOG_DATASET?.trim() || datasetId();
  const table = process.env.BIGQUERY_REPORT_LOG_TABLE?.trim() || "portfolio_daily_report_log";
  const project = projectId();
  const bigquery = getBigQueryClient();
  const fq = `${project}.${dataset}.${table}`;

  try {
    await bigquery.query({
      query: `
        CREATE TABLE IF NOT EXISTS \`${fq}\` (
          report_date STRING,
          sent_at TIMESTAMP
        )
      `,
    });
    await bigquery.query({
      query: `
        INSERT INTO \`${fq}\` (report_date, sent_at)
        SELECT @report_date, CURRENT_TIMESTAMP()
        FROM (SELECT 1)
        WHERE NOT EXISTS (
          SELECT 1 FROM \`${fq}\` WHERE report_date = @report_date
        )
      `,
      params: { report_date: reportDate },
    });
  } catch (error) {
    console.error("[analytics-report] Failed to mark report as sent.", error);
  }
}
