"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    n: "01",
    tone: "orange",
    when: "Week 1",
    title: "Discover",
    text: "Clear goals, the people who will use it, and the scope, set down before the build starts.",
    points: ["Define requirements and goals", "Understand users and use cases", "Plan scope and milestones"],
    art: <DiscoverArt />,
  },
  {
    n: "02",
    tone: "blue",
    when: "Weeks 2 to 3",
    title: "Design",
    text: "Layouts for mobile and web, reviewed with you before development starts.",
    points: ["Flows and wireframes", "Interface and interactions", "Review and iterate together"],
    art: <DesignArt />,
  },
  {
    n: "03",
    tone: "green",
    when: "Weeks 4 to 8",
    title: "Build",
    text: "The interface and the API, built together and checked before launch.",
    points: ["Frontend and backend development", "API integration", "Testing and performance checks"],
    art: <BuildArt />,
  },
  {
    n: "04",
    tone: "warm",
    when: "Week 9",
    title: "Launch & grow",
    text: "A calm launch, then updates and support so the product keeps up as you grow.",
    points: ["Deploy to production", "Monitor and stabilize", "Ongoing updates and support"],
    art: <LaunchArt />,
  },
] as const;

const ENTER_ORDER = [1, 2, 0, 3] as const;

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = [...section.querySelectorAll<HTMLElement>(".pp-card")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.add("is-in"));
      return;
    }

    let started = false;
    const play = () => {
      if (started) return;
      started = true;
      ENTER_ORDER.forEach((cardIndex, step) => {
        const card = cards[cardIndex];
        if (!card) return;
        const id = window.setTimeout(() => card.classList.add("is-in"), step * 420);
        timers.current.push(id);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        play();
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, []);

  return (
    <section ref={sectionRef} className="pp-section" aria-labelledby="process-title">
      <div className="dk-geo" aria-hidden="true">
        <div className="dk-geo-grid">
          {Array.from({ length: 20 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>
      <div className="pp-wrap">
        <header className="pp-head">
          <div className="pp-lead">
            <h2 id="process-title">
              Nine weeks, <span>first call to launch</span>
            </h2>
            <p>A focused, end-to-end process to take your product from idea to a live release.</p>
          </div>
          <div className="pp-aside">
            <span className="pp-rule" aria-hidden="true" />
            <p className="pp-note">
              <span className="pp-cal" aria-hidden="true">
                <CalendarMark />
              </span>
              A typical website. Stores and larger builds are scoped in the first week.
            </p>
          </div>
        </header>
        <ol className="pp-grid">
          {steps.map((step) => (
            <li key={step.n} className={`pp-card pp-card-${step.tone}`}>
              <span className="pp-orbit" aria-hidden="true">
                <i className="pp-orbit-glow" />
                <i className="pp-orbit-line" />
              </span>
              <div className="pp-meta">
                <span className={`pp-num pp-num-${step.tone}`}>{step.n}</span>
                <span className="pp-when">{step.when}</span>
              </div>
              <div className="pp-art" aria-hidden="true">
                {step.art}
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul>
                {step.points.map((point) => (
                  <li key={point}>
                    <CheckMark />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CalendarMark() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="12" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 8.5h14M7 3v3M13 3v3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg className="pp-check" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <circle cx="9" cy="9" r="8" fill="rgba(255, 77, 28, 0.16)" stroke="rgba(255, 77, 28, 0.55)" strokeWidth="1" />
      <path d="M5.4 9.2 8 11.7 12.7 6.6" fill="none" stroke="#ff7a45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DiscoverArt() {
  return (
    <svg viewBox="0 0 180 140" fill="none">
      <defs>
        <linearGradient id="pp-d-board" x1="30" y1="18" x2="110" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2a211c" />
          <stop offset="1" stopColor="#17141a" />
        </linearGradient>
        <linearGradient id="pp-d-glow" x1="120" y1="40" x2="160" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff4d1c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff4d1c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="126" rx="48" ry="8" fill="rgba(0,0,0,0.35)" />
      <rect x="28" y="22" width="82" height="98" rx="16" fill="url(#pp-d-board)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <rect x="48" y="14" width="42" height="18" rx="9" fill="#ff4d1c" />
      <rect x="56" y="20" width="26" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <g stroke="#ff7a45" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 48 54 56 68 40" />
        <path d="M46 68 54 76 68 60" />
      </g>
      <path d="M46 88 54 96 68 80" stroke="rgba(255,176,136,0.45)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="78" y="46" width="20" height="5" rx="2.5" fill="rgba(255,176,136,0.55)" />
      <rect x="78" y="66" width="18" height="5" rx="2.5" fill="rgba(255,176,136,0.4)" />
      <rect x="78" y="86" width="14" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
      <circle cx="138" cy="72" r="34" fill="url(#pp-d-glow)" />
      <circle cx="138" cy="72" r="26" fill="rgba(255,77,28,0.12)" stroke="rgba(255,122,69,0.7)" strokeWidth="2" />
      <circle cx="138" cy="72" r="14" fill="none" stroke="#ff4d1c" strokeWidth="2.5" />
      <circle cx="138" cy="72" r="5" fill="#ff4d1c" />
      <circle cx="138" cy="72" r="2" fill="#fff" />
      <path d="M154 56 168 42" stroke="#f6f5f2" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M160 38h12v12" stroke="#f6f5f2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DesignArt() {
  return (
    <svg viewBox="0 0 180 140" fill="none">
      <defs>
        <linearGradient id="pp-des-win" x1="24" y1="18" x2="156" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#24202a" />
          <stop offset="1" stopColor="#141218" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="126" rx="50" ry="8" fill="rgba(0,0,0,0.35)" />
      <rect x="24" y="18" width="132" height="96" rx="18" fill="url(#pp-des-win)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <path d="M24 36h132" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      <circle cx="40" cy="27" r="3.2" fill="#ff4d1c" />
      <circle cx="52" cy="27" r="3.2" fill="#4c8dff" />
      <circle cx="64" cy="27" r="3.2" fill="#3ddc97" />
      <rect x="40" y="50" width="52" height="44" rx="10" fill="rgba(255,77,28,0.14)" stroke="rgba(255,122,69,0.45)" />
      <path d="M48 78 62 64l10 10 8-8 14 12" stroke="#ff7a45" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="62" cy="60" r="4" fill="#ff8a3d" />
      <rect x="104" y="50" width="38" height="10" rx="5" fill="#ff4d1c" />
      <rect x="104" y="68" width="30" height="7" rx="3.5" fill="rgba(255,176,136,0.45)" />
      <rect x="104" y="82" width="34" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
      <path d="M132 86 152 108" stroke="#f6f5f2" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M142 78 160 96 150 110 132 92z" fill="#f6f5f2" />
      <path d="M146 82 156 92" stroke="#ff4d1c" strokeWidth="1.6" />
    </svg>
  );
}

function BuildArt() {
  return (
    <svg viewBox="0 0 180 140" fill="none">
      <defs>
        <linearGradient id="pp-b-win" x1="20" y1="24" x2="140" y2="118" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1b1a22" />
          <stop offset="1" stopColor="#101016" />
        </linearGradient>
        <linearGradient id="pp-b-badge" x1="118" y1="64" x2="166" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff7a45" />
          <stop offset="1" stopColor="#ff4d1c" />
        </linearGradient>
      </defs>
      <ellipse cx="88" cy="126" rx="48" ry="8" fill="rgba(0,0,0,0.35)" />
      <rect x="20" y="24" width="118" height="88" rx="16" fill="url(#pp-b-win)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
      <rect x="20" y="24" width="118" height="18" rx="16" fill="rgba(255,255,255,0.05)" />
      <rect x="20" y="34" width="118" height="8" fill="rgba(255,255,255,0.05)" />
      <circle cx="36" cy="33" r="3.2" fill="#ff4d1c" />
      <circle cx="48" cy="33" r="3.2" fill="#4c8dff" />
      <circle cx="60" cy="33" r="3.2" fill="#3ddc97" />
      <rect x="36" y="56" width="42" height="6" rx="3" fill="#ff4d1c" />
      <rect x="36" y="70" width="68" height="6" rx="3" fill="#7aa7ff" />
      <rect x="36" y="84" width="36" height="6" rx="3" fill="#3ddc97" />
      <rect x="36" y="98" width="52" height="6" rx="3" fill="#ff8a3d" />
      <rect x="118" y="70" width="46" height="42" rx="14" fill="url(#pp-b-badge)" />
      <path d="M134 92 128 98l6 6M148 92l6 6-6 6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LaunchArt() {
  return (
    <svg viewBox="0 0 180 140" fill="none">
      <defs>
        <linearGradient id="pp-l-body" x1="78" y1="18" x2="118" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff7f2" />
          <stop offset="1" stopColor="#ffd0c2" />
        </linearGradient>
        <linearGradient id="pp-l-flame" x1="90" y1="100" x2="90" y2="128" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffb088" />
          <stop offset="1" stopColor="#ff4d1c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="96" cy="118" rx="42" ry="10" fill="rgba(255,77,28,0.18)" />
      <ellipse cx="96" cy="116" rx="28" ry="6" fill="rgba(255,255,255,0.12)" />
      <path d="M96 18c18 16 26 38 26 58 0 10-5 18-12 22H82c-7-4-12-12-12-22 0-20 8-42 26-58z" fill="url(#pp-l-body)" stroke="#ff4d1c" strokeWidth="2.4" />
      <path d="M96 20c9 18 14 36 14 54 0 7-2.5 13-7 17h-7V20z" fill="#ff4d1c" />
      <circle cx="96" cy="62" r="9" fill="#ff8a3d" />
      <circle cx="96" cy="62" r="4" fill="#fff7f2" />
      <path d="M80 78c-14 7-20 16-22 26 12-2 18-9 22-16z" fill="#1a1714" />
      <path d="M112 78c14 7 20 16 22 26-12-2-18-9-22-16z" fill="#1a1714" />
      <path d="M90 102c2 10 4 16 6 22 2-6 4-12 6-22-2 2-4 3-6 3s-4-1-6-3z" fill="url(#pp-l-flame)" />
      <path d="M58 42l8 4M50 58l10 2M64 28l6 8" stroke="#ffb088" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
