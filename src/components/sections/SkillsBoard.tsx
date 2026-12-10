"use client";

import { useState } from "react";
import { skills } from "@/data/skills";

const items = skills.flatMap((group) => group.items.map((name) => ({ name, group: group.title })));

export function SkillsBoard() {
  const [active, setActive] = useState("TypeScript");

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="scroll-mt-24 bg-[#07071a] bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.16)_0_1px,transparent_1.5px),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.14)_0_1px,transparent_1.5px),radial-gradient(circle_at_40%_80%,rgba(255,255,255,0.12)_0_1px,transparent_1.5px)] bg-[length:180px_180px,240px_240px,200px_200px] px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="stack-title" className="text-center text-4xl font-semibold tracking-tight text-[#7c6cff] sm:text-5xl">
          Skills
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item) => {
            const selected = item.name === active;
            return (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(item.name)}
                  onMouseEnter={() => setActive(item.name)}
                  className={
                    selected
                      ? "flex w-full items-center justify-center gap-2 rounded-2xl border border-[#7c6cff] bg-[#17172b] px-4 py-5 text-sm font-medium shadow-[0_0_28px_rgba(90,80,255,0.55)]"
                      : "flex w-full items-center justify-center rounded-2xl border border-white/5 bg-[#141428] px-4 py-5 text-sm text-[#e8e8f0] hover:border-white/15"
                  }
                >
                  {item.name}
                  {selected ? <span aria-hidden="true">★</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-center text-sm text-[#9a9ab8]">{active} is part of the working stack. No proficiency scores.</p>
      </div>
    </section>
  );
}
