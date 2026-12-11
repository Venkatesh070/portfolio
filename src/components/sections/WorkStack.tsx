"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { PlatformChips } from "@/components/ui/PlatformChips";
import type { Project } from "@/types";

const tones = ["sathya", "platform", "edulynk"] as const;

function Scene({ tone, name }: { tone: string; name: string }) {
  if (tone === "edulynk") {
    return (
      <div className="wk-scene wk-scene-edulynk">
        <div className="wk-board">
          <div className="wk-board-bar" />
          <div className="wk-board-row" />
          <div className="wk-board-row is-short" />
          <div className="wk-board-grid">
            <span />
            <span />
            <span />
          </div>
        </div>
        <strong>{name}</strong>
      </div>
    );
  }

  if (tone === "platform") {
    return (
      <div className="wk-scene wk-scene-platform">
        <div className="wk-laptop">
          <div className="wk-laptop-bar" />
          <div className="wk-laptop-hero" />
          <div className="wk-laptop-cols">
            <span />
            <span />
            <span />
          </div>
        </div>
        <strong>{name}</strong>
      </div>
    );
  }

  return (
    <div className="wk-scene wk-scene-sathya">
      <div className="wk-phone is-back" />
      <div className="wk-phone">
        <span />
        <span />
        <span />
      </div>
      <strong>{name}</strong>
    </div>
  );
}

function CaseMedia({
  href,
  tone,
  name,
  image,
  imageAlt,
}: {
  href: string;
  tone: string;
  name: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <Link href={href} className="wk-media">
      {image ? (
        <img src={image} alt={imageAlt ?? ""} className="wk-photo" />
      ) : (
        <Scene tone={tone} name={name} />
      )}
      <span className="wk-cursor">View case</span>
    </Link>
  );
}

export function WorkStack({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = root.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const point = { x: 0, y: 0, known: false };

    const updateCards = () => {
      if (reduced) return;
      const cards = [...list.querySelectorAll<HTMLElement>(".wk-card")];
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) {
          card.style.transform = "";
          card.style.opacity = "";
          return;
        }
        const current = card.getBoundingClientRect();
        const upcoming = next.getBoundingClientRect();
        const span = Math.max(current.height, 1);
        const progress = Math.min(1, Math.max(0, (current.bottom - upcoming.top) / span));
        if (progress <= 0.001) {
          card.style.transform = "";
          card.style.opacity = "";
          return;
        }
        const scale = 1 - progress * 0.075;
        card.style.transform = `translate3d(0, ${-progress * 16}px, 0) scale(${scale})`;
        card.style.opacity = String(1 - progress * 0.85);
      });
    };

    const placeCursor = () => {
      const cursors = list.querySelectorAll<HTMLElement>(".wk-cursor");
      cursors.forEach((node) => node.classList.remove("is-on"));
      if (!point.known) return;
      const media = document
        .elementsFromPoint(point.x, point.y)
        .map((element) => element.closest<HTMLElement>(".wk-media"))
        .find((element) => element && list.contains(element));
      if (!media) return;
      const node = media.querySelector<HTMLElement>(".wk-cursor");
      const box = media.getBoundingClientRect();
      if (!node || box.width === 0 || box.height === 0) return;
      const x = ((point.x - box.left) / box.width) * media.clientWidth;
      const y = ((point.y - box.top) / box.height) * media.clientHeight;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate3d(-50%, -50%, 0)`;
      node.classList.add("is-on");
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateCards();
        placeCursor();
      });
    };
    const onMove = (event: PointerEvent) => {
      point.x = event.clientX;
      point.y = event.clientY;
      point.known = true;
      placeCursor();
    };
    const onLeave = () => {
      point.known = false;
      list.querySelectorAll(".wk-cursor").forEach((node) => node.classList.remove("is-on"));
    };

    updateCards();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const total = String(projects.length).padStart(2, "0");

  return (
    <div className="wk-list" ref={root}>
      {projects.map((project, index) => {
        const tone = tones[index % tones.length];
        const href = `/works?from=case#work-${project.slug}`;
        return (
          <div className="wk-slot" key={project.slug} style={{ zIndex: index + 1 }}>
            <article className="wk-card">
              <div className="wk-copy">
                <div className="wk-meta">
                  <span>{String(index + 1).padStart(2, "0")} / {total}</span>
                  <span>Case study</span>
                </div>
                <div className="wk-copy-main">
                  <h3>{project.name}</h3>
                  <p className="wk-line">{project.category}</p>
                  <p className="wk-summary">{project.summary}</p>
                  <PlatformChips />
                </div>
                <div className="wk-foot">
                  <Link href={href} className="wk-study">
                    View case study
                    <span className="wk-study-icon" aria-hidden="true">
                      <span>→</span>
                      <span>→</span>
                    </span>
                  </Link>
                </div>
              </div>
              <CaseMedia
                href={href}
                tone={tone}
                name={project.name}
                image={project.image}
                imageAlt={project.imageAlt}
              />
            </article>
          </div>
        );
      })}
    </div>
  );
}
