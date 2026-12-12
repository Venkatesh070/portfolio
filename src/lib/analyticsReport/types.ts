export type VisitorReportRow = {
  visitorId: string;
  userPseudoId: string;
  visitorName: string;
  ipAddress: string;
  deviceName: string;
  deviceModel: string;
  firstVisitAt: Date;
  lastVisitAt: Date;
  totalVisits: number;
  pagesViewed: number;
  projectsViewed: string[];
  contactClicked: boolean;
  emailClicked: boolean;
  whatsappClicked: boolean;
  startProjectClicked: boolean;
  isNewVisitor: boolean;
};

export type DailyAnalyticsSummary = {
  reportDate: string;
  timezone: "Asia/Kolkata";
  totalUniqueVisitors: number;
  newVisitors: number;
  returningVisitors: number;
  totalSessions: number;
  totalPageViews: number;
  totalProjectViews: number;
  contactCtaClicks: number;
  emailCtaClicks: number;
  whatsappCtaClicks: number;
  startProjectCtaClicks: number;
};

export type DailyAnalyticsReport = {
  summary: DailyAnalyticsSummary;
  visitors: VisitorReportRow[];
};

export type ReportBuildResult =
  | { ok: true; report: DailyAnalyticsReport; source: "bigquery" }
  | {
      ok: false;
      code:
        | "BIGQUERY_NOT_CONFIGURED"
        | "BIGQUERY_QUERY_FAILED"
        | "EMAIL_NOT_CONFIGURED"
        | "ALREADY_SENT"
        | "UNAUTHORIZED"
        | "UNKNOWN";
      message: string;
      setupHints?: string[];
    };
