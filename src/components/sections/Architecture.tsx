"use client";

import { useState } from "react";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { cx } from "@/lib/utils";

const nodes = [
  {
    name: "React Native / Next.js",
    detail:
      "The client. Mobile screens or a server-rendered web application, depending on the product.",
  },
  {
    name: "REST APIs",
    detail: "The contract between the interface and the services behind it.",
  },
  {
    name: "Node.js / NestJS",
    detail: "Application services: authentication, business rules, and integrations.",
  },
  {
    name: "MongoDB / PostgreSQL / DynamoDB",
    detail: "The data store chosen for the shape of the records, not as a default.",
  },
  {
    name: "AWS S3 / CloudFront / Firebase",
    detail: "Files, delivery, and the mobile or hosting services that sit beside the API.",
  },
];

export function Architecture() {
  const [active, setActive] = useState(0);
  const current = nodes[active] ?? nodes[0];

  return (
    <Section id="architecture">
      <SectionHeading
        id="architecture-title"
        index="04 — Architecture"
        title="How the pieces usually connect."
        description="A representative architecture for the kind of product I build. It is not a diagram of one deployed system."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <ol className="relative space-y-3">
          {nodes.map((node, index) => {
            const selected = index === active;
            return (
              <li key={node.name} className="relative">
                {index < nodes.length - 1 ? (
                  <span
                    className="absolute top-12 left-5 hidden h-[calc(100%-0.5rem)] w-px bg-gradient-to-b from-accent/70 to-cyan/20 sm:block"
                    aria-hidden="true"
                  />
                ) : null}
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={cx(
                    "relative flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition",
                    selected
                      ? "border-accent/50 bg-accent/10 shadow-[0_0_40px_-24px_rgba(76,141,255,0.9)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25",
                  )}
                >
                  <span
                    className={cx(
                      "h-2.5 w-2.5 shrink-0 rounded-full",
                      selected ? "bg-cyan shadow-[0_0_16px_rgba(126,231,255,0.9)]" : "bg-white/30",
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-medium text-foreground">{node.name}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <aside className="h-fit rounded-3xl border border-white/10 bg-[#0b1120] p-6" aria-live="polite">
          <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">Layer</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight">{current?.name}</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{current?.detail}</p>
        </aside>
      </div>
    </Section>
  );
}
