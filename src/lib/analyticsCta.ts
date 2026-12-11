/** Shared CTA classification for client tracking and report queries. */

export type AnalyticsCtaType =
  | "contact"
  | "email"
  | "whatsapp"
  | "start_project"
  | "case_study"
  | "other";

export function classifyCta(params: {
  href?: string | null;
  label?: string | null;
  className?: string | null;
  analyticsId?: string | null;
}): AnalyticsCtaType {
  const href = (params.href || "").toLowerCase();
  const label = (params.label || "").toLowerCase();
  const className = (params.className || "").toLowerCase();
  const analyticsId = (params.analyticsId || "").toLowerCase();
  const blob = `${href} ${label} ${className} ${analyticsId}`;

  if (
    href.startsWith("mailto:") ||
    blob.includes("mailto") ||
    /\bemail\b/.test(label) ||
    analyticsId.includes("email")
  ) {
    return "email";
  }

  if (
    href.includes("wa.me") ||
    href.includes("whatsapp") ||
    blob.includes("whatsapp") ||
    className.includes("wa-chat") ||
    className.includes("ft-wa") ||
    analyticsId.includes("whatsapp")
  ) {
    return "whatsapp";
  }

  if (
    label.includes("let's connect") ||
    label.includes("lets connect") ||
    label.includes("start a project") ||
    label.includes("start project") ||
    label.includes("talk about your project") ||
    analyticsId.includes("start_project") ||
    className.includes("vp-talk")
  ) {
    return "start_project";
  }

  if (
    href.includes("/contact") ||
    label.includes("contact") ||
    label.includes("get in touch") ||
    label.includes("send enquiry") ||
    analyticsId.includes("contact")
  ) {
    return "contact";
  }

  if (
    label.includes("view case study") ||
    label.includes("case study") ||
    href.includes("/works") ||
    href.includes("/projects/") ||
    analyticsId.includes("case_study")
  ) {
    return "case_study";
  }

  return "other";
}
