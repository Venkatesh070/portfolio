"use client";

import { useState } from "react";

const items = [
  {
    q: "How do I get started?",
    a: "Send a note with what you want to build. I reply with questions or a suggested way to approach the system.",
  },
  {
    q: "What do you build?",
    a: "Mobile apps with React Native or Flutter, web applications with React and Next.js, and backends with Node.js and NestJS.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. The work is remote, with direct communication and a written scope before the build starts.",
  },
  {
    q: "Can you work on an existing application?",
    a: "Yes. That includes bug fixes, performance work, dependency upgrades, and new features on a product that is already live.",
  },
  {
    q: "How is the work scoped?",
    a: "We agree on the scope before development starts. Larger products are broken into a first release rather than an open-ended build.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="border-t border-black/10 bg-[#f4f2ee] px-5 py-20 text-[#0e0e0e] sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">Questions, answered</h2>
          <p className="mt-4 text-[#5c5854]">A short note is enough if you are still deciding.</p>
        </div>
        <div>
          {items.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className={`border-t border-black/10 ${expanded ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  {item.q}
                  <span className="faq-mark" aria-hidden="true">
                    +
                  </span>
                </button>
                <div className={`faq-panel ${expanded ? "open" : ""}`}>
                  <div>
                    <p className="pb-4 text-sm leading-6 text-[#3a3a3a]">{item.a}</p>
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
