"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function WorksHero({ count }: { count: number }) {
  const router = useRouter();
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    const sync = () => {
      setShowBack(new URLSearchParams(window.location.search).get("from") === "case");
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  };

  return (
    <>
      {showBack ? (
        <div className="wa-back-bar">
          <button type="button" className="wa-back" onClick={goBack} aria-label="Back to case study">
            <BackIcon />
            Back
          </button>
        </div>
      ) : null}
      <header className="wa-hero">
        <div className="wa-hero-title">
          <h1>
            Work
            <sup>({count})</sup>
          </h1>
        </div>
        <div className="wa-hero-copy">
          <p>
            Mobile apps and web products for startups, agencies, and businesses — retail, real
            estate, fintech, telecom, construction, and product platforms, each scoped and built
            for the job.
          </p>
          <Link href="/contact" className="wa-talk">
            Talk about your project
          </Link>
        </div>
      </header>
    </>
  );
}

function BackIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M8.5 2.5 4 7l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
