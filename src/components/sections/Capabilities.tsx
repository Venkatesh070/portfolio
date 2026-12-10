"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { serviceId, services } from "@/data/services";
import { contactHref } from "@/lib/utils";

const tones = ["violet", "violet", "amber", "green", "violet", "violet"] as const;

export function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        section.classList.add("is-in");
        observer.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="services" aria-labelledby="services-title" className="ex-section scroll-mt-20">
      <div className="ex-blob ex-blob-a" aria-hidden="true" />
      <div className="ex-blob ex-blob-b" aria-hidden="true" />
      <div className="ex-blob ex-blob-c" aria-hidden="true" />
      <div className="ex-wrap">
        <header className="ex-head">
          <p className="ex-kicker">
            <span aria-hidden="true">&lt;/&gt;</span> My expertise
          </p>
          <h2 id="services-title">
            What I{" "}
            <span>
              take on
              <svg className="ex-scribble" viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="ex-ink" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffb088" />
                    <stop offset="42%" stopColor="#ff4d1c" />
                    <stop offset="100%" stopColor="#ff8a3d" />
                  </linearGradient>
                </defs>
                <path
                  className="ex-brush"
                  fill="url(#ex-ink)"
                  d="M4 16 C 22 9, 48 7, 86 11 C 128 15, 156 8, 198 12 C 236 16, 264 8, 296 13 C 266 18, 232 22, 196 18 C 156 14, 126 21, 86 17 C 46 13, 22 20, 4 16 Z"
                />
                <path
                  className="ex-glint"
                  d="M10 15 C 70 10, 140 13, 210 12 S 286 14, 292 13"
                  pathLength="1"
                  fill="none"
                  stroke="#fff7f2"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p>One developer for the interface, the API, and the release.</p>
        </header>
        <div className="ex-grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              id={serviceId(service.title)}
              className="ex-card scroll-mt-24"
              style={{ "--ex-i": index } as CSSProperties}
            >
              <div className="ex-copy">
                <span className={`ex-num ex-num-${tones[index]}`}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={contactHref(service.inquiryType)}>
                  Discuss this <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className={`ex-art ex-art-${service.icon}`} aria-hidden="true">
                <ServiceArt icon={service.icon} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArt({ icon }: { icon: (typeof services)[number]["icon"] }) {
  if (icon === "mobile") return <Phones />;
  if (icon === "web") return <Laptop />;
  if (icon === "backend") return <Servers />;
  if (icon === "saas") return <Rocket />;
  if (icon === "cloud") return <Cloud />;
  return <Maintain />;
}

function Phones() {
  return (
    <svg viewBox="0 0 150 140">
      <defs>
        <linearGradient id="ex-phone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a62" />
          <stop offset="1" stopColor="#ff4d1c" />
        </linearGradient>
      </defs>
      <g transform="translate(58 16) rotate(10)">
        <rect width="58" height="104" rx="14" fill="#2b2b31" />
        <rect x="4" y="8" width="50" height="88" rx="10" fill="#1c1c22" />
        <circle cx="29" cy="48" r="10" fill="#3DDC84" />
        <rect x="24" y="44" width="10" height="8" rx="2" fill="#fff" />
        <rect x="21" y="46" width="3" height="4" rx="1.2" fill="#3DDC84" />
        <rect x="34" y="46" width="3" height="4" rx="1.2" fill="#3DDC84" />
      </g>
      <g transform="translate(22 28) rotate(-8)">
        <rect width="58" height="104" rx="14" fill="url(#ex-phone)" />
        <rect x="4" y="8" width="50" height="88" rx="10" fill="#e23b10" />
        <path fill="#fff" d="M32 34c-3 0-6 2-7 5-1 0-3 1-3 3 0 4 2 8 4 10 1 1 2 2 3 2 1 0 2-1 3-1s2 1 3 1 2-1 3-2c2-2 4-6 4-10 0-2-2-3-3-3-1-3-4-5-7-5z" />
        <path fill="#fff" d="M34 30c1-2 3-3 5-3-1 2-3 3-5 3z" />
      </g>
    </svg>
  );
}

function Laptop() {
  return (
    <svg viewBox="0 0 160 130">
      <defs>
        <linearGradient id="ex-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a62" />
          <stop offset="1" stopColor="#ff4d1c" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="112" rx="58" ry="8" fill="#f4f2ee" />
      <path d="M28 96h104l10 12H18z" fill="#d9d3e6" />
      <path d="M34 96h92l6 8H28z" fill="#eeeaf6" />
      <rect x="38" y="22" width="84" height="72" rx="8" fill="#cfc8dc" />
      <rect x="42" y="26" width="76" height="60" rx="4" fill="url(#ex-screen)" />
      <text x="80" y="64" textAnchor="middle" fill="#fff" fontSize="22" fontFamily="Inter, sans-serif" fontWeight="700">&lt;/&gt;</text>
    </svg>
  );
}

function Servers() {
  return (
    <svg viewBox="0 0 160 140">
      <ellipse cx="78" cy="122" rx="48" ry="8" fill="#f4f2ee" />
      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(28 ${22 + index * 30})`}>
          <rect width="78" height="26" rx="7" fill={index === 1 ? "#e23b10" : "#ff4d1c"} />
          <circle cx="12" cy="13" r="3" fill="#ffd3c4" />
          <rect x="22" y="10" width="28" height="5" rx="2.5" fill="#fff4f0" />
        </g>
      ))}
      <g transform="translate(96 58)">
        <path d="M28 28c8 0 10-6 16-6 8 0 14 6 14 13H14c0-6 6-7 14-7z" fill="#fff4f0" stroke="#ff4d1c" strokeWidth="2" />
        <text x="28" y="30" textAnchor="middle" fill="#ff4d1c" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700">API</text>
      </g>
      <circle cx="128" cy="102" r="12" fill="#ff4d1c" />
      <circle cx="128" cy="102" r="5" fill="none" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function Rocket() {
  return (
    <svg viewBox="0 0 150 140">
      <ellipse cx="74" cy="116" rx="46" ry="14" fill="#d9f5e4" />
      <path d="M48 108c8 10 18 14 26 14s18-4 26-14c-8 4-18 6-26 6s-18-2-26-6z" fill="#b7ebc8" />
      <path d="M74 18c18 14 26 36 26 58 0 8-4 16-10 20H58c-6-4-10-12-10-20 0-22 8-44 26-58z" fill="#fff" stroke="#ff4d1c" strokeWidth="3" />
      <path d="M74 18c8 16 12 34 12 52 0 6-2 12-6 16h-6V18z" fill="#ff4d1c" />
      <circle cx="74" cy="62" r="9" fill="#ff8a3d" />
      <circle cx="74" cy="62" r="4" fill="#ffe0c2" />
      <path d="M58 78c-14 6-20 16-22 24 10-2 18-8 22-16z" fill="#111" />
      <path d="M90 78c14 6 20 16 22 24-10-2-18-8-22-16z" fill="#111" />
    </svg>
  );
}

function Cloud() {
  return (
    <svg viewBox="0 0 160 140">
      <ellipse cx="80" cy="118" rx="40" ry="8" fill="#f4f2ee" />
      <path d="M46 78c0-16 12-28 28-28 4 0 8 1 12 3 4-12 16-20 30-18 16 2 26 16 24 32 10 2 16 12 14 22-2 10-12 16-22 16H58c-12 0-20-8-12-27z" fill="#ff4d1c" />
      <text x="84" y="78" textAnchor="middle" fill="#fff" fontSize="16" fontFamily="Inter, sans-serif" fontWeight="700">aws</text>
      <path d="M108 92l14 8-6 2 4 10-8-8-4 6z" fill="#ff8a3d" />
      <g fill="#fff" stroke="#ff4d1c" strokeWidth="2">
        <circle cx="58" cy="108" r="14" />
        <circle cx="96" cy="108" r="14" />
      </g>
      <text x="58" y="112" textAnchor="middle" fill="#ff4d1c" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700">CI</text>
      <text x="96" y="112" textAnchor="middle" fill="#ff4d1c" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700">CD</text>
    </svg>
  );
}

function Maintain() {
  return (
    <svg viewBox="0 0 160 140">
      <rect x="28" y="22" width="104" height="86" rx="12" fill="#fff" stroke="#ff4d1c" strokeWidth="3" />
      <path d="M28 36h104" stroke="#ff4d1c" strokeWidth="3" />
      <circle cx="42" cy="30" r="3" fill="#ff4d1c" />
      <circle cx="52" cy="30" r="3" fill="#ffd3c4" />
      <path d="M62 68a16 16 0 1 1 8 14" fill="none" stroke="#ff4d1c" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 78l4 8-8-2z" fill="#ff4d1c" />
      <circle cx="112" cy="96" r="16" fill="#111" />
      <circle cx="112" cy="96" r="6" fill="none" stroke="#fff" strokeWidth="3" />
      <rect x="109" y="82" width="6" height="8" rx="2" fill="#111" />
    </svg>
  );
}
