"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const portrait = "/images/venkatesh-portrait.jpg";

const steps = [
  {
    time: "After you send",
    title: "A reply from me",
    body: "Not an autoresponder. I read every enquiry myself and reply by email or WhatsApp, whichever you prefer, with a few questions.",
  },
  {
    time: "When it makes sense",
    title: "A short call",
    body: "We talk through the product, the platforms you need, and the scope. Bring whoever signs off if that helps.",
  },
  {
    time: "After the call",
    title: "A written quote",
    body: "Scope, timeline, and price in plain language. If I am not the right fit, I will say so.",
  },
] as const;

export function ContactNext() {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = [...list.querySelectorAll<HTMLElement>(".ct-timeline > li")];
      if (!items.length) return;

      const viewH = window.innerHeight;
      const listRect = list.getBoundingClientRect();
      const start = viewH * 0.72;
      const end = viewH * 0.28;
      const travel = Math.max(1, listRect.height);
      const raw = (start - listRect.top) / travel;
      const next = reduced ? 1 : Math.min(1, Math.max(0, raw));
      setProgress(next);

      let lit = 0;
      items.forEach((item, index) => {
        const top = item.getBoundingClientRect().top;
        if (top <= end) lit = index;
      });
      if (next >= 0.92) lit = items.length - 1;
      if (next <= 0.08) lit = 0;
      setActive(lit);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="ct-next" aria-labelledby="ct-next-title">
      <div className="ct-next-photo">
        <Image
          src={portrait}
          alt="Venkatesh Thanneeru"
          width={896}
          height={1195}
          className="ct-next-img"
        />
      </div>
      <div className="ct-next-copy">
        <h2 id="ct-next-title">What happens next</h2>
        <ol
          ref={listRef}
          className="ct-timeline"
          style={{ ["--ct-p" as string]: progress.toFixed(4) }}
        >
          <span className="ct-timeline-fill" aria-hidden="true" />
          {steps.map((step, index) => (
            <li key={step.title} className={index <= active ? "is-hot" : undefined}>
              <p className="ct-time">{step.time}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
