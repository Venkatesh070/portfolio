import { NextResponse } from "next/server";
import { formatIstDate } from "@/lib/analyticsReport/dates";
import { runDailyAnalyticsReport } from "@/lib/analyticsReport/runDailyReport";

// With nextConfig.cacheComponents, route segment configs like `runtime` / `dynamic`
// are not allowed. This handler is request-driven (uses headers/searchParams).
export const maxDuration = 60;

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;

  const header = request.headers.get("authorization") || "";
  if (header === `Bearer ${secret}`) return true;

  const url = new URL(request.url);
  if (url.searchParams.get("secret") === secret) return true;

  // Vercel Cron sends this header when CRON_SECRET is configured on the project.
  const cronHeader = request.headers.get("x-vercel-cron-secret") || "";
  if (cronHeader && cronHeader === secret) return true;

  return false;
}

async function handle(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json(
      { ok: false, code: "UNAUTHORIZED", message: "Missing or invalid CRON_SECRET." },
      { status: 401 },
    );
  }

  const url = new URL(request.url);
  const reportDate = url.searchParams.get("date") || formatIstDate();
  const force = url.searchParams.get("force") === "1";

  console.info("[analytics-report] Starting daily report.", { reportDate, force });
  const result = await runDailyAnalyticsReport({ reportDate, force });

  if (!result.ok) {
    const status =
      result.code === "ALREADY_SENT"
        ? 200
        : result.code === "BIGQUERY_NOT_CONFIGURED" || result.code === "EMAIL_NOT_CONFIGURED"
          ? 503
          : 500;

    console.warn("[analytics-report] Completed with issue.", result);
    return NextResponse.json(result, { status });
  }

  console.info("[analytics-report] Sent.", {
    reportDate,
    visitors: result.report.summary.totalUniqueVisitors,
    provider: result.provider,
    to: result.to,
  });

  return NextResponse.json({
    ok: true,
    reportDate,
    emailed: result.emailed,
    provider: result.provider,
    to: result.to,
    summary: result.report.summary,
    visitorCount: result.report.visitors.length,
  });
}

export async function GET(request: Request) {
  return handle(request);
}

export async function POST(request: Request) {
  return handle(request);
}
