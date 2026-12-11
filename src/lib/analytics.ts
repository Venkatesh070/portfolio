"use client";

import { logEvent, setUserProperties } from "firebase/analytics";
import { getFirebaseAnalytics, isFirebaseConfigured } from "@/lib/firebase";

type AnalyticsParams = Record<string, string | number | boolean | undefined | null>;

function cleanParams(params?: AnalyticsParams) {
  if (!params) return undefined;
  const next: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    next[key] = typeof value === "string" ? value.slice(0, 100) : value;
  }
  return Object.keys(next).length ? next : undefined;
}

export async function trackEvent(name: string, params?: AnalyticsParams) {
  if (!isFirebaseConfigured()) return;
  const analytics = await getFirebaseAnalytics();
  if (!analytics) return;
  // Firebase accepts custom event names as strings at runtime.
  logEvent(analytics, name as "page_view", cleanParams(params));
}

export function trackPageView(path: string, title?: string) {
  return trackEvent("page_view", {
    page_path: path,
    page_title: title || (typeof document !== "undefined" ? document.title : path),
    page_location: typeof window !== "undefined" ? window.location.href : path,
  });
}

export function trackScreenView(screenName: string, screenClass?: string) {
  return trackEvent("screen_view", {
    firebase_screen: screenName,
    firebase_screen_class: screenClass ?? screenName,
  });
}

export function trackButtonClick(params: {
  id?: string;
  label?: string;
  href?: string;
  location?: string;
  ctaType?: string;
}) {
  return trackEvent("select_content", {
    content_type: "button",
    item_id: params.id || params.href || params.label || "unknown",
    item_name: params.label || params.id || "unknown",
    link_url: params.href,
    page_location: params.location,
    cta_type: params.ctaType,
  });
}

export function trackOutboundClick(href: string, label?: string) {
  return trackEvent("click", {
    link_url: href,
    link_text: label,
    outbound: true,
  });
}

export function trackProjectView(params: {
  projectName: string;
  projectSlug?: string;
  pagePath?: string;
}) {
  return trackEvent("project_view", {
    project_name: params.projectName,
    project_slug: params.projectSlug,
    page_path: params.pagePath,
  });
}

export function trackCtaClick(ctaType: string, params?: {
  label?: string;
  href?: string;
  location?: string;
}) {
  const eventName =
    ctaType === "email"
      ? "email_click"
      : ctaType === "whatsapp"
        ? "whatsapp_click"
        : ctaType === "start_project"
          ? "start_project_click"
          : ctaType === "contact"
            ? "contact_click"
            : "cta_click";

  return trackEvent(eventName, {
    cta_type: ctaType,
    item_name: params?.label,
    link_url: params?.href,
    page_location: params?.location,
  });
}

export async function setAnalyticsUserProperty(name: string, value: string) {
  if (!isFirebaseConfigured()) return;
  const analytics = await getFirebaseAnalytics();
  if (!analytics) return;
  setUserProperties(analytics, { [name]: value.slice(0, 36) });
}
