"use client";

import { useLayoutEffect, useRef } from "react";

type Point = { x: number; y: number };
type Side = "left" | "right";

const leads: { tag: number; side: Side; x: number; y: number; bow: number }[] = [
  { tag: 1, side: "right", x: 0.23, y: 0.36, bow: -14 },
  { tag: 2, side: "right", x: 0.28, y: 0.68, bow: 16 },
  { tag: 3, side: "left", x: 0.8, y: 0.36, bow: -12 },
  { tag: 4, side: "left", x: 0.79, y: 0.7, bow: 16 },
];

function edgePoint(el: HTMLElement, side: Side): Point {
  const rect = el.getBoundingClientRect();
  return {
    x: side === "right" ? rect.right : rect.left,
    y: rect.top + rect.height / 2,
  };
}

function imageBox(img: HTMLImageElement) {
  const rect = img.getBoundingClientRect();
  const natW = img.naturalWidth || 1312;
  const natH = img.naturalHeight || 1199;
  const scale = Math.min(rect.width / natW, rect.height / natH);
  const width = natW * scale;
  const height = natH * scale;
  return {
    left: rect.left + (rect.width - width) / 2,
    top: rect.bottom - height,
    width,
    height,
  };
}

function curve(from: Point, to: Point, bow: number) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = bow * Math.min(1, len / 160);
  const c1x = from.x + dx * 0.42;
  const c1y = from.y + bend;
  const c2x = to.x - dx * 0.18;
  const c2y = to.y + bend * 0.2;
  return `M${from.x.toFixed(1)} ${from.y.toFixed(1)} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

export function TagConnectors() {
  const svgRef = useRef<SVGSVGElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const glow = glowRef.current;
    const line = lineRef.current;
    const stage = svg?.closest(".vp-stage");
    const portrait = stage?.querySelector(".vp-avatar img");
    if (!svg || !glow || !line || !(stage instanceof HTMLElement) || !(portrait instanceof HTMLImageElement)) return;

    const dots = [...svg.querySelectorAll<SVGCircleElement>(".vp-dot, .vp-dot-ring")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = () => {
      const box = stage.getBoundingClientRect();
      const photo = imageBox(portrait);
      if (box.width === 0 || box.height === 0 || photo.width === 0) return;
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);

      const paths = leads.flatMap((lead) => {
        const chip = stage.querySelector(`.vp-tag-${lead.tag}`);
        if (!(chip instanceof HTMLElement)) return [];
        const from = edgePoint(chip, lead.side);
        const to = {
          x: photo.left + photo.width * lead.x,
          y: photo.top + photo.height * lead.y,
        };
        const start = { x: from.x - box.left, y: from.y - box.top };
        const end = { x: to.x - box.left, y: to.y - box.top };
        return [{ d: curve(start, end, lead.bow), end }];
      });

      const d = paths.map((path) => path.d).join(" ");
      glow.setAttribute("d", d);
      line.setAttribute("d", d);
      paths.forEach((path, index) => {
        const ring = dots[index * 2];
        const dot = dots[index * 2 + 1];
        if (!ring || !dot || !path.end) return;
        ring.setAttribute("cx", path.end.x.toFixed(1));
        ring.setAttribute("cy", path.end.y.toFixed(1));
        dot.setAttribute("cx", path.end.x.toFixed(1));
        dot.setAttribute("cy", path.end.y.toFixed(1));
      });
    };

    const loop = () => {
      draw();
      if (!reduced) frame = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("resize", draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", draw);
    };
  }, []);

  return (
    <svg ref={svgRef} className="vp-connectors" viewBox="0 0 100 100" aria-hidden="true">
      <path ref={glowRef} className="vp-line-glow" />
      <path ref={lineRef} className="vp-line" />
      {leads.map((lead) => (
        <g key={lead.tag}>
          <circle className="vp-dot-ring" r="7" />
          <circle className="vp-dot" r="2.6" />
        </g>
      ))}
    </svg>
  );
}
