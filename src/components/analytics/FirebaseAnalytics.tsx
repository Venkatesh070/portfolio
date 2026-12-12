"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  trackButtonClick,
  trackCtaClick,
  trackOutboundClick,
  trackPageView,
  trackProjectView,
  trackScreenView,
  trackVisitorContext,
} from "@/lib/analytics";
import { classifyCta } from "@/lib/analyticsCta";
import { isFirebaseConfigured } from "@/lib/firebase";
import { getProject } from "@/data/projects";

function screenNameFromPath(pathname: string) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/works")) return "works";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/projects/")) return `project_${pathname.split("/")[2] || "detail"}`;
  if (pathname.startsWith("/privacy")) return "privacy";
  if (pathname.startsWith("/terms")) return "terms";
  return pathname.replace(/^\//, "").replace(/\//g, "_") || "unknown";
}

function labelFromTarget(target: HTMLElement) {
  const explicit =
    target.getAttribute("data-analytics") ||
    target.getAttribute("aria-label") ||
    target.getAttribute("title");
  if (explicit?.trim() && explicit !== "false") return explicit.trim();

  const text = (target.innerText || target.textContent || "").replace(/\s+/g, " ").trim();
  if (text) return text.slice(0, 80);

  if (target instanceof HTMLAnchorElement && target.href) return target.href;
  return target.id || target.tagName.toLowerCase();
}

function closestTrackable(node: EventTarget | null) {
  if (!(node instanceof Element)) return null;
  return node.closest<HTMLElement>(
    "a[href], button, [role='button'], [data-analytics], input[type='submit'], input[type='button']",
  );
}

function projectFromPathOrHash(pathname: string, hash: string) {
  const projectMatch = pathname.match(/^\/projects\/([a-z0-9-]+)/i);
  if (projectMatch?.[1]) {
    const project = getProject(projectMatch[1]);
    return {
      slug: projectMatch[1],
      name: project?.name || projectMatch[1],
    };
  }

  const hashMatch = /^#?work-([a-z0-9-]+?)(?:-details)?$/i.exec(hash);
  if (hashMatch?.[1]) {
    const project = getProject(hashMatch[1]);
    return {
      slug: hashMatch[1],
      name: project?.name || hashMatch[1],
    };
  }

  return null;
}

export function FirebaseAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastProjectKey = useRef<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;

    const query = searchParams?.toString();
    const path = query ? `${pathname}?${query}` : pathname;
    const screen = screenNameFromPath(pathname);

    void trackPageView(path);
    void trackScreenView(screen, "portfolio");
    void trackVisitorContext();

    const project = projectFromPathOrHash(pathname, window.location.hash);
    const projectKey = project ? `${pathname}:${project.slug}` : null;
    if (project && projectKey !== lastProjectKey.current) {
      lastProjectKey.current = projectKey;
      void trackProjectView({
        projectName: project.name,
        projectSlug: project.slug,
        pagePath: path,
      });
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;

    const onHashChange = () => {
      if (!pathname.startsWith("/works")) return;
      const project = projectFromPathOrHash(pathname, window.location.hash);
      if (!project) return;
      const projectKey = `${pathname}:${project.slug}`;
      if (projectKey === lastProjectKey.current) return;
      lastProjectKey.current = projectKey;
      void trackProjectView({
        projectName: project.name,
        projectSlug: project.slug,
        pagePath: `${pathname}${window.location.hash}`,
      });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [pathname]);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;

      const target = closestTrackable(event.target);
      if (!target) return;
      if (target.getAttribute("data-analytics") === "false") return;
      if (target.hasAttribute("disabled") || target.getAttribute("aria-disabled") === "true") {
        return;
      }

      const label = labelFromTarget(target);
      const id = target.id || target.getAttribute("data-analytics-id") || undefined;
      const href =
        target instanceof HTMLAnchorElement
          ? target.href
          : target.getAttribute("href") || undefined;
      const location = window.location.pathname;
      const ctaType = classifyCta({
        href,
        label,
        className: target.className?.toString?.() || "",
        analyticsId: id,
      });

      void trackButtonClick({ id, label, href, location, ctaType });

      if (ctaType !== "other" && ctaType !== "case_study") {
        void trackCtaClick(ctaType, { label, href, location });
      }

      if (href) {
        try {
          const url = new URL(href, window.location.origin);
          if (url.origin !== window.location.origin) {
            void trackOutboundClick(url.href, label);
          }
        } catch {
          // Ignore invalid URLs.
        }
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
