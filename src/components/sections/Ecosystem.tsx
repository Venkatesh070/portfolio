"use client";

import { useState } from "react";
import { skills } from "@/data/skills";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { cx } from "@/lib/utils";

export function Ecosystem() {
  const [active, setActive] = useState("All");
  const categories = ["All", ...skills.map((group) => group.title)];
  const visible =
    active === "All" ? skills : skills.filter((group) => group.title === active);

  return (
    <Section id="stack">
      <SectionHeading
        id="stack-title"
        index="02 — Ecosystem"
        title="A working technical ecosystem."
        description="The tools I use to design, build, and ship. No ratings, only the stack."
      />
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter technologies">
        {categories.map((category) => {
          const selected = category === active;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category)}
              className={cx(
                "rounded-full border px-3 py-1.5 text-sm transition",
                selected
                  ? "border-accent/50 bg-accent/15 text-foreground"
                  : "border-white/10 text-muted hover:border-white/25 hover:text-foreground",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="relative mt-8">
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          viewBox="0 0 1000 360"
          aria-hidden="true"
        >
          <path
            d="M80 70 C 220 70, 260 180, 420 180 S 700 70, 900 120"
            fill="none"
            className="architecture-line"
            stroke="rgba(76,141,255,0.45)"
            strokeWidth="1.5"
          />
          <path
            d="M120 280 C 300 240, 520 300, 860 230"
            fill="none"
            className="architecture-line"
            stroke="rgba(126,231,255,0.35)"
            strokeWidth="1.5"
          />
        </svg>
        <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((group) => (
            <article
              key={group.title}
              className="rounded-3xl border border-white/10 bg-[#0b1120]/90 p-5 backdrop-blur"
            >
              <h3 className="text-sm font-medium tracking-wide text-cyan">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-muted transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-foreground hover:shadow-[0_0_24px_-12px_rgba(76,141,255,0.9)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
