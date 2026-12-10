"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    const onHome = window.location.pathname === "/";
    if (onHome && window.location.hash) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
    if (onHome) window.scrollTo(0, 0);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (onHome) window.scrollTo(0, 0);
      const skip = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(skip);
    }

    const root = document.documentElement;
    root.style.overflow = "hidden";
    const curtain = document.querySelector(".preloader");
    let closed = false;
    let release = 0;

    const finish = (event?: Event) => {
      if (event instanceof AnimationEvent && event.animationName !== "pre-leave") return;
      if (closed) return;
      closed = true;
      release = window.setTimeout(() => {
        if (onHome) window.scrollTo(0, 0);
        root.classList.add("is-opened");
        root.style.overflow = "";
        setGone(true);
      }, 520);
    };

    curtain?.addEventListener("animationend", finish);
    const backup = window.setTimeout(() => finish(), 7000);
    return () => {
      curtain?.removeEventListener("animationend", finish);
      window.clearTimeout(backup);
      window.clearTimeout(release);
      root.style.overflow = "";
    };
  }, []);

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
