"use client";

import { useEffect } from "react";

const SELECTOR = [
  ".ai-accent",
  ".fq-accent",
  ".fq-badge",
  ".ex-kicker",
  ".pp-head h2 span",
  ".wk-works",
  ".orange-ink",
].join(",");

export function OrangeInk() {
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    let boot = 0;

    const bind = () => {
      const nodes = [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter(
        (node) => !node.classList.contains("is-lit"),
      );
      if (!nodes.length) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        nodes.forEach((node) => node.classList.add("is-lit"));
        return;
      }

      if (!observer) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-lit");
              observer?.unobserve(entry.target);
            });
          },
          { threshold: 0.3, rootMargin: "0px 0px -6% 0px" },
        );
      }

      nodes.forEach((node) => observer?.observe(node));
    };

    const start = () => {
      bind();
      mo = new MutationObserver(bind);
      mo.observe(document.body, { childList: true, subtree: true });
    };

    if (
      document.documentElement.classList.contains("is-opened") ||
      !document.querySelector(".preloader")
    ) {
      start();
    } else {
      boot = window.setInterval(() => {
        if (!document.documentElement.classList.contains("is-opened")) return;
        window.clearInterval(boot);
        start();
      }, 120);
      // Fallback if preloader path is skipped
      window.setTimeout(() => {
        window.clearInterval(boot);
        start();
      }, 4000);
    }

    return () => {
      window.clearInterval(boot);
      observer?.disconnect();
      mo?.disconnect();
    };
  }, []);

  return null;
}
