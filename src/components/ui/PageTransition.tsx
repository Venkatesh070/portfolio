"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function routeRank(path: string) {
  if (path === "/") return 0;
  if (path.startsWith("/works")) return 1;
  if (path.startsWith("/projects/")) return 2;
  if (path.startsWith("/contact")) return 3;
  if (path.startsWith("/privacy") || path.startsWith("/terms")) return 4;
  return 2;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const previousPath = useRef(pathname);
  const direction = useRef(1);

  if (previousPath.current !== pathname) {
    direction.current =
      routeRank(pathname) >= routeRank(previousPath.current) ? 1 : -1;
    previousPath.current = pathname;
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }, [pathname, reduceMotion]);

  const slide = 64 * direction.current;

  return (
    <>
      <motion.div
        key={`progress-${pathname}`}
        className="route-progress"
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.25, delay: 0.35 },
        }}
      />
      <motion.div
        key={pathname}
        className="page-transition"
        initial={reduceMotion ? false : { opacity: 0, x: slide }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
