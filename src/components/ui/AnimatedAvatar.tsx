"use client";

import { useEffect, useRef } from "react";

export function AnimatedAvatar({ variant = "bust" }: { variant?: "bust" | "mark" }) {
  const head = useRef<SVGGElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 16;
        const y = (event.clientY / window.innerHeight - 0.5) * 10;
        if (head.current) head.current.style.transform = `translate(${x}px, ${y}px)`;
        if (pupils.current) pupils.current.style.transform = `translate(${x * 0.45}px, ${y * 0.35}px)`;
      });
    };

    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const view = variant === "mark" ? "145 130 230 230" : "40 90 440 560";

  return (
    <svg viewBox={view} className="h-full w-full" role="img" aria-label="Animated portrait">
      <g className="avatar-float">
        <g ref={head}>
          <path d="M70 640c28-150 110-210 190-218 80 8 162 68 190 218H70Z" fill="#171311" />
          <path d="M188 470c18 26 40 70 72 84 32-14 54-58 72-84-22 16-50 26-72 26s-50-10-72-26Z" fill="#f6f1ea" />
          <path d="M214 452h92c8 26 6 56-8 80-22 8-54 8-76 0-14-24-16-54-8-80Z" fill="#e7a67a" />
          <ellipse cx="260" cy="250" rx="124" ry="118" fill="#1b140f" />
          <ellipse cx="188" cy="168" rx="28" ry="22" fill="#1b140f" />
          <ellipse cx="250" cy="142" rx="36" ry="24" fill="#1b140f" />
          <ellipse cx="320" cy="160" rx="30" ry="22" fill="#1b140f" />
          <ellipse cx="260" cy="328" rx="102" ry="108" fill="#f0b48a" />
          <ellipse cx="158" cy="328" rx="16" ry="24" fill="#e39b72" />
          <ellipse cx="362" cy="328" rx="16" ry="24" fill="#e39b72" />
          <path d="M178 292c18-14 40-6 50 8" fill="none" stroke="#2c221c" strokeWidth="7" strokeLinecap="round" />
          <path d="M294 300c14-16 38-18 52-2" fill="none" stroke="#2c221c" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="214" cy="336" rx="22" ry="14" fill="#fffaf6" />
          <ellipse cx="314" cy="336" rx="22" ry="14" fill="#fffaf6" />
          <g ref={pupils}>
            <circle cx="218" cy="337" r="8" fill="#241810" />
            <circle cx="318" cy="337" r="8" fill="#241810" />
            <circle cx="221" cy="334" r="2.4" fill="#fff" />
            <circle cx="321" cy="334" r="2.4" fill="#fff" />
          </g>
          <ellipse className="avatar-lid" cx="214" cy="336" rx="24" ry="16" fill="#f0b48a" />
          <ellipse className="avatar-lid" cx="314" cy="336" rx="24" ry="16" fill="#f0b48a" />
          <path d="M252 352c8 12 16 14 18 14" fill="none" stroke="#c48462" strokeWidth="4" strokeLinecap="round" />
          <path d="M228 390c16 14 46 14 64 0" fill="none" stroke="#a85a48" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M176 378c10 48 30 96 84 108 54-12 74-60 84-108-18 22-46 40-84 42-38-2-66-20-84-42Z"
            fill="#241910"
          />
        </g>
      </g>
    </svg>
  );
}
