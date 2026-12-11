"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SEEN_KEY = "portfolio-preloader-seen";

export function Preloader() {
  const pathname = usePathname();
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const onHome = pathname === "/";
    if (onHome && window.location.hash) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
    if (onHome) window.scrollTo(0, 0);

    const root = document.documentElement;
    const alreadySeen = sessionStorage.getItem(SEEN_KEY) === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const openSite = () => {
      if (onHome) window.scrollTo(0, 0);
      root.classList.add("is-opened");
      root.style.overflow = "";
      sessionStorage.setItem(SEEN_KEY, "1");
      setGone(true);
    };

    // Opening animation only once, and only on the home page.
    if (!onHome || alreadySeen || reduced) {
      openSite();
      return;
    }

    root.style.overflow = "hidden";
    const curtain = document.querySelector(".preloader");
    let closed = false;
    let release = 0;

    const finish = (event?: Event) => {
      if (event instanceof AnimationEvent && event.animationName !== "pre-leave") return;
      if (closed) return;
      closed = true;
      release = window.setTimeout(() => openSite(), 520);
    };

    curtain?.addEventListener("animationend", finish);
    const backup = window.setTimeout(() => finish(), 7000);
    return () => {
      curtain?.removeEventListener("animationend", finish);
      window.clearTimeout(backup);
      window.clearTimeout(release);
      root.style.overflow = "";
    };
  }, [pathname]);

  if (gone) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <div className="pre-top">
        <span className="pre-status">
          <i />
          <b className="is-build">Build</b>
          <b className="is-launch">Launch</b>
          <b className="is-ready">Ready</b>
        </span>
        <span className="pre-count">
          <b />
        </span>
      </div>
      <div className="pre-line">
        <span />
      </div>
      <p className="pre-name">
        Venkatesh
        <span>Venkatesh</span>
      </p>
    </div>
  );
}
