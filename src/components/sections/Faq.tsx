"use client";

import { useState } from "react";

const items = [
  {
    q: "How do I get started?",
    a: "Send a note with what you want to build. I reply with questions or a suggested way to approach the system.",
    icon: "rocket" as const,
  },
  {
    q: "What do you build?",
    a: "Mobile apps with React Native or Flutter, web applications with React and Next.js, and backends with Node.js and NestJS.",
    icon: "layers" as const,
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. The work is remote, with direct communication and a written scope before the build starts.",
    icon: "people" as const,
  },
  {
    q: "Can you work on an existing application?",
    a: "Yes. That includes bug fixes, performance work, dependency upgrades, and new features on a product that is already live.",
    icon: "code" as const,
  },
  {
    q: "How is the work scoped?",
    a: "We agree on the scope before development starts. Larger products are broken into a first release rather than an open-ended build.",
    icon: "nodes" as const,
  },
];

export function Faq() {
  const [open, setOpen] = useState(3);

  return (
    <section className="fq-section" aria-labelledby="faq-title">
      <div className="fq-blobs" aria-hidden="true">
        <span className="fq-blob fq-blob-tr" />
        <span className="fq-blob fq-blob-br" />
        <span className="fq-blob fq-blob-bl" />
      </div>

      <div className="fq-shell">
        <div className="fq-intro">
          <span className="fq-badge">
            <FaqBadgeIcon />
            FAQ
          </span>

          <h2 id="faq-title">
            Questions,{" "}
            <span className="fq-accent">
              answered
              <svg className="fq-underline" viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M2 12 C42 5, 78 15, 112 9 S172 4, 218 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="fq-lead">A short note is enough if you are still deciding.</p>

          <div className="fq-art" aria-hidden="true">
            <FaqArt />
          </div>
        </div>

        <div className="fq-list">
          {items.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className={`fq-item ${expanded ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="fq-trigger"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <span className="fq-icon" aria-hidden="true">
                    <FaqIcon name={item.icon} />
                  </span>
                  <span className="fq-q">{item.q}</span>
                  <span className="fq-mark" aria-hidden="true">
                    {expanded ? "−" : "+"}
                  </span>
                </button>
                <div className={`fq-panel ${expanded ? "open" : ""}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqBadgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 6.5A3.5 3.5 0 0 1 8.5 3h7A3.5 3.5 0 0 1 19 6.5v5A3.5 3.5 0 0 1 15.5 15H11l-4.2 3.2c-.7.54-1.8.04-1.8-.82V6.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FaqIcon({ name }: { name: (typeof items)[number]["icon"] }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
  };

  if (name === "rocket") {
    return (
      <svg {...common}>
        <path d="M12 3c3.2 2.1 5 5.4 5 9.2 0 1.7-.4 3.2-1 4.5l-1.6.3-.9 2.2H10.5l-.9-2.2-1.6-.3c-.6-1.3-1-2.8-1-4.5C7 8.4 8.8 5.1 12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9.2 17.8 8 21M14.8 17.8 16 21M10.2 11.2h3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="9.2" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  if (name === "layers") {
    return (
      <svg {...common}>
        <path d="m4.5 9 7.5-4 7.5 4-7.5 4-7.5-4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m4.5 13 7.5 4 7.5-4M4.5 16.5 12 20.5l7.5-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "people") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4.5 18.5c.6-2.5 2.5-3.8 4.5-3.8s3.9 1.3 4.5 3.8M13.2 14.9c1.1-.5 2.4-.5 3.6.1 1.4.7 2.3 2 2.7 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "code") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5" width="17" height="12" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9.2 9.2 7 11.4l2.2 2.2M14.8 9.2 17 11.4l-2.2 2.2M11.2 14.2l1.6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 19h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17" cy="8" r="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="9" cy="17" r="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17" cy="16" r="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.7 8.5 15.3 9.2M8.6 15.4 15.4 14.6M7.8 9 8.4 15M16.4 10v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function FaqArt() {
  return (
    <svg className="fq-art-svg" viewBox="0 0 420 320" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fqBubble" x1="70" y1="40" x2="280" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff8a3d" />
          <stop offset="0.55" stopColor="#ff4d1c" />
          <stop offset="1" stopColor="#e63d0f" />
        </linearGradient>
        <linearGradient id="fqShine" x1="120" y1="70" x2="210" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="fqSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#ff4d1c" floodOpacity="0.28" />
        </filter>
      </defs>

      <path d="M292 58l10-18M318 74l18-8M278 86l-8-16" stroke="#ff4d1c" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <path d="M336 108l14 4M268 48l6-14" stroke="#ff8a3d" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />

      <g filter="url(#fqSoft)">
        <path
          d="M86 62c0-24 20-44 46-44h96c26 0 46 20 46 44v78c0 24-20 44-46 44h-54l-38 34c-7 6-18.5.8-18.5-8.2V184c-17.5-8-31.5-26-31.5-48V62Z"
          fill="url(#fqBubble)"
        />
        <path
          d="M118 72c18-18 48-26 78-18"
          stroke="url(#fqShine)"
          strokeWidth="14"
          strokeLinecap="round"
          opacity="0.55"
        />
        <text
          x="176"
          y="148"
          textAnchor="middle"
          fill="#fff"
          fontFamily="var(--font-dm), DM Sans, sans-serif"
          fontSize="92"
          fontWeight="800"
        >
          ?
        </text>
      </g>

      <g filter="url(#fqSoft)">
        <path
          d="M248 168c0-16 13-29 29-29h78c16 0 29 13 29 29v42c0 16-13 29-29 29h-36l-24 22c-4.5 4.1-12 .5-12-5.6V239c-12-5-23-16-23-30v-41Z"
          fill="#f7f4ef"
          stroke="rgba(255,77,28,0.12)"
        />
        <circle cx="292" cy="198" r="7" fill="#ff4d1c" />
        <circle cx="318" cy="198" r="7" fill="#ff4d1c" />
        <circle cx="344" cy="198" r="7" fill="#ff4d1c" />
      </g>
    </svg>
  );
}
