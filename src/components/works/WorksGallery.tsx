"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackProjectView } from "@/lib/analytics";
import type { Project } from "@/types";

type ViewMode = "grid" | "index";

const FILTER_ORDER = [
  "All",
  "React Native",
  "Flutter",
  "Web",
  "Mobile",
  "Case studies",
  "Other",
] as const;

export function WorksGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [view, setView] = useState<ViewMode>("grid");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [hoverSlug, setHoverSlug] = useState<string | null>(null);
  const [preview, setPreview] = useState({ x: 0, y: 0, on: false });
  const rootRef = useRef<HTMLDivElement>(null);
  const pendingHashSlug = useRef<string | null>(null);
  const filterRef = useRef(filter);
  const viewRef = useRef(view);
  filterRef.current = filter;
  viewRef.current = view;

  const counts = useMemo(() => {
    const next: Record<string, number> = { All: projects.length };
    for (const project of projects) {
      for (const platform of project.platforms ?? []) {
        next[platform] = (next[platform] ?? 0) + 1;
      }
    }
    return next;
  }, [projects]);

  const filters = FILTER_ORDER.filter((name) => name === "All" || (counts[name] ?? 0) > 0);

  const visible = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.platforms?.includes(filter));
  }, [filter, projects]);

  const hoverProject = hoverSlug ? projects.find((project) => project.slug === hoverSlug) : null;

  useEffect(() => {
    setHoverSlug(null);
    setPreview((prev) => ({ ...prev, on: false }));
    if (pendingHashSlug.current) {
      const slug = pendingHashSlug.current;
      pendingHashSlug.current = null;
      setOpenSlug(slug);
      return;
    }
    setOpenSlug(null);
  }, [filter, view]);

  useEffect(() => {
    if (!openSlug) return;
    const project = projects.find((item) => item.slug === openSlug);
    if (project) {
      void trackProjectView({
        projectName: project.name,
        projectSlug: project.slug,
        pagePath: `/works#work-${project.slug}`,
      });
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frame = window.requestAnimationFrame(() => {
      const target =
        document.getElementById(`work-${openSlug}-details`) ??
        document.getElementById(`work-${openSlug}`);
      target?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [openSlug, projects]);

  // Open a project when arriving from "View case study" (/works?from=case#work-slug).
  useEffect(() => {
    const openFromHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      const match = /^work-([a-z0-9-]+?)(?:-details)?$/.exec(raw);
      if (!match) return;
      const slug = match[1];
      if (!projects.some((project) => project.slug === slug)) return;

      const needsReset = filterRef.current !== "All" || viewRef.current !== "index";
      if (needsReset) {
        pendingHashSlug.current = slug;
        setFilter("All");
        setView("index");
        return;
      }

      pendingHashSlug.current = null;
      setOpenSlug(slug);
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [projects]);

  const toggle = (slug: string) => {
    setOpenSlug((current) => (current === slug ? null : slug));
  };

  const onIndexMove = (event: React.PointerEvent, slug: string) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const root = rootRef.current?.getBoundingClientRect();
    if (!root) return;
    const previewW = Math.min(280, root.width * 0.42);
    const x = Math.min(
      Math.max(12, event.clientX - root.left + 28),
      Math.max(12, root.width - previewW - 12),
    );
    const y = Math.min(
      Math.max(12, event.clientY - root.top - 40),
      Math.max(12, root.height - 360),
    );
    setHoverSlug(slug);
    setPreview({ on: true, x, y });
  };

  const onIndexLeave = () => {
    setHoverSlug(null);
    setPreview((prev) => ({ ...prev, on: false }));
  };

  return (
    <div className="wa-gallery" ref={rootRef}>
      <div className="wa-toolbar">
        <div className="wa-filters">
          <span className="wa-platform-label">Platform</span>
          <div className="wa-pills" role="tablist" aria-label="Filter by platform">
            {filters.map((name) => {
              const active = filter === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "wa-pill is-active" : "wa-pill"}
                  onClick={() => setFilter(name)}
                >
                  {name}
                  <sup>{counts[name] ?? 0}</sup>
                </button>
              );
            })}
          </div>
        </div>

        <div className="wa-views" role="group" aria-label="Layout">
          <button
            type="button"
            className={view === "grid" ? "wa-view is-active" : "wa-view"}
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <GridIcon />
            Grid
          </button>
          <button
            type="button"
            className={view === "index" ? "wa-view is-active" : "wa-view"}
            aria-pressed={view === "index"}
            onClick={() => setView("index")}
          >
            <IndexIcon />
            Index
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="wa-masonry">
          {visible.map((project, index) => {
            const open = openSlug === project.slug;
            return (
              <article
                key={project.slug}
                id={`work-${project.slug}`}
                className={`wa-tile is-${index % 2 === 0 ? "tall" : "wide"}${open ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="wa-tile-hit"
                  aria-expanded={open}
                  onClick={() => toggle(project.slug)}
                >
                  {project.image ? (
                    <img src={project.image} alt={project.imageAlt ?? project.name} />
                  ) : (
                    <div className="wa-tile-empty">
                      <strong>{project.name}</strong>
                      <span>{project.category}</span>
                    </div>
                  )}
                  <span className="wa-tile-meta">
                    <em>{project.name}</em>
                    <span>{open ? "Hide details" : "View details"}</span>
                  </span>
                </button>
                {open ? <ProjectDetails project={project} /> : null}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="wa-index-wrap">
          <ol className="wa-index">
            {visible.map((project, index) => {
              const open = openSlug === project.slug;
              return (
                <li
                  key={project.slug}
                  id={`work-${project.slug}`}
                  className={open ? "is-open" : undefined}
                >
                  <button
                    type="button"
                    className="wa-index-row"
                    aria-expanded={open}
                    onClick={() => toggle(project.slug)}
                    onPointerEnter={(event) => onIndexMove(event, project.slug)}
                    onPointerMove={(event) => onIndexMove(event, project.slug)}
                    onPointerLeave={onIndexLeave}
                  >
                    <span className="wa-index-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="wa-index-name">{project.name}</span>
                    <span className="wa-index-cat">{project.category}</span>
                    <span className="wa-index-go" aria-hidden="true">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open ? <ProjectDetails project={project} /> : null}
                </li>
              );
            })}
          </ol>

          <div
            className={`wa-hover-preview${preview.on && hoverProject ? " is-on" : ""}`}
            style={{ transform: `translate3d(${preview.x}px, ${preview.y}px, 0)` }}
            aria-hidden="true"
          >
            {hoverProject?.image ? (
              <img src={hoverProject.image} alt="" />
            ) : hoverProject ? (
              <div className="wa-hover-empty">
                <strong>{hoverProject.name}</strong>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const features = project.features.filter((feature) => feature.status === "completed");
  const showContribution =
    Boolean(project.contribution) &&
    project.contribution !== "Not published." &&
    project.contribution !== "Engineering contribution details for this project are not published on this page.";

  return (
    <div className="wa-details" id={`work-${project.slug}-details`}>
      <div className="wa-details-grid">
        <div className="wa-details-copy">
          <p className="wa-details-kicker">{project.category}</p>
          <h3 className="wa-details-title">{project.name}</h3>
          <p className="wa-details-summary">{project.summary}</p>
          <p className="wa-details-body">{project.description}</p>

          {showContribution ? (
            <section className="wa-details-block">
              <h4>Contribution</h4>
              <p>{project.contribution}</p>
            </section>
          ) : null}

          {features.length > 0 ? (
            <section className="wa-details-block">
              <h4>Key features</h4>
              <ul className="wa-details-features">
                {features.map((feature) => (
                  <li key={feature.title}>
                    <strong>{feature.title}</strong>
                    <span>{feature.description}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

        </div>

        <aside className="wa-details-side">
          {project.image ? (
            <div className="wa-details-media">
              <img src={project.image} alt={project.imageAlt ?? project.name} />
            </div>
          ) : null}
          {(project.platforms?.length ?? 0) > 0 ? (
            <section className="wa-details-block">
              <h4>Platforms</h4>
              <ul className="wa-details-tech">
                {project.platforms?.map((platform) => (
                  <li key={platform}>{platform}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="1" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="8" width="5" height="5" rx="1" fill="currentColor" />
    </svg>
  );
}

function IndexIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 3.5h10M2 7h10M2 10.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
