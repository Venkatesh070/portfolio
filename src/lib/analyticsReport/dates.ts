import "server-only";

export const REPORT_TIMEZONE = "Asia/Kolkata" as const;

/** Calendar date YYYY-MM-DD in Asia/Kolkata. */
export function formatIstDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: REPORT_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Human subject/body date like 11 Dec 2025. */
export function formatReportDateLabel(isoDate: string) {
  const noonIst = new Date(`${isoDate}T12:00:00+05:30`);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: REPORT_TIMEZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(noonIst);
}

export function formatVisitStamp(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: REPORT_TIMEZONE,
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .replace(",", "")
    .replace(/\bam\b/i, "AM")
    .replace(/\bpm\b/i, "PM");
}

/** Suffix for GA4 export tables: 20251211 */
export function toTableSuffix(isoDate: string) {
  return isoDate.replaceAll("-", "");
}

export function addDaysIso(isoDate: string, days: number) {
  const start = new Date(`${isoDate}T12:00:00+05:30`);
  start.setTime(start.getTime() + days * 24 * 60 * 60 * 1000);
  return formatIstDate(start);
}

export function reportingWindow(isoDate: string) {
  const nextIso = addDaysIso(isoDate, 1);
  return {
    dayStart: isoDate,
    dayEnd: nextIso,
    startSuffix: toTableSuffix(isoDate),
    // Include next calendar suffix for late UTC events still belonging to IST day.
    endSuffix: toTableSuffix(nextIso),
  };
}
