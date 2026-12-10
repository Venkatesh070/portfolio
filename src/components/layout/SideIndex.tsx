"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";
import { cx } from "@/lib/utils";

export function SideIndex() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    const elements = navigation
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [onHome]);

  if (!onHome) return null;

  return (
    <nav aria-label="Sections" className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 lg:block">
      <ol className="space-y-3 text-[11px] tracking-[0.16em] text-white/45 uppercase">
        {navigation.map((item, index) => {
          const current = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "true" : undefined}
                className={cx("block transition hover:text-white", current && "text-white")}
              >
                0{index + 1} {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
