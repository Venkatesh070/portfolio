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

async function readDeviceInfo() {
  if (typeof navigator === "undefined") {
    return { name: "Unknown device", model: "Unknown model" };
  }

  const ua = navigator.userAgent || "";
  const uaData = (
    navigator as Navigator & {
      userAgentData?: {
        platform?: string;
        mobile?: boolean;
        getHighEntropyValues?: (hints: string[]) => Promise<{
          model?: string;
          platform?: string;
          platformVersion?: string;
        }>;
      };
    }
  ).userAgentData;

  let name = "Desktop";
  let model = "";

  if (/iPhone/i.test(ua)) {
    name = "Apple iPhone";
    model = "iPhone";
  } else if (/iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    name = "Apple iPad";
    model = "iPad";
  } else if (/Android/i.test(ua)) {
    name = /Mobile/i.test(ua) ? "Android phone" : "Android tablet";
    model = ua.match(/Android [^;]+; ([^)]+)\)/)?.[1]?.trim() || name;
  } else if (/Macintosh|Mac OS X/i.test(ua)) {
    name = "Apple Mac";
    model = "Mac";
  } else if (/Windows/i.test(ua)) {
    name = "Windows PC";
    model = ua.match(/Windows NT ([^;)]+)/)?.[1] ? `Windows NT ${ua.match(/Windows NT ([^;)]+)/)?.[1]}` : "Windows";
  } else if (/Linux/i.test(ua)) {
    name = "Linux PC";
    model = "Linux";
  } else if (uaData?.platform) {
    name = uaData.mobile ? `${uaData.platform} phone` : uaData.platform;
    model = uaData.platform;
  }

  try {
    const high = await uaData?.getHighEntropyValues?.(["model", "platform", "platformVersion"]);
    if (high?.model?.trim()) model = high.model.trim();
    if (high?.platform && high.platformVersion) {
      model = model && model !== "Mac" && model !== "Windows" ? model : `${high.platform} ${high.platformVersion}`.trim();
    }
  } catch {
    // High-entropy hints are optional.
  }

  let browser = "";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = "Chrome";
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";

  return {
    name: browser ? `${name} · ${browser}` : name,
    model: model || name,
  };
}

export async function trackVisitorName(name: string) {
  const visitorName = name.trim().slice(0, 80);
  if (visitorName.length < 2) return;

  try {
    localStorage.setItem("vt_visitor_name", visitorName);
  } catch {
    // Ignore storage failures.
  }

  await setAnalyticsUserProperty("visitor_name", visitorName);
  await trackEvent("visitor_identity", {
    visitor_name: visitorName,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
  });
}

export async function trackVisitorContext() {
  if (typeof window === "undefined") return;

  const sessionKey = "vt_visitor_context";
  if (sessionStorage.getItem(sessionKey) === "1") return;

  let ip = "";
  try {
    const response = await fetch("/api/analytics/context", { cache: "no-store" });
    const data = (await response.json().catch(() => null)) as { ip?: string | null } | null;
    ip = data?.ip?.trim() || "";
  } catch {
    ip = "";
  }

  const device = await readDeviceInfo();
  let visitorName = "";
  try {
    visitorName = localStorage.getItem("vt_visitor_name")?.trim() || "";
  } catch {
    visitorName = "";
  }

  await trackEvent("visitor_context", {
    ip_address: ip || "unknown",
    device_name: device.name,
    device_model: device.model,
    visitor_name: visitorName || undefined,
    page_path: window.location.pathname,
  });

  try {
    sessionStorage.setItem(sessionKey, "1");
  } catch {
    // Ignore storage failures.
  }
}

export async function setAnalyticsUserProperty(name: string, value: string) {
  if (!isFirebaseConfigured()) return;
  const analytics = await getFirebaseAnalytics();
  if (!analytics) return;
  setUserProperties(analytics, { [name]: value.slice(0, 36) });
}
