"use client";

import { Suspense } from "react";
import { FirebaseAnalytics } from "@/components/analytics/FirebaseAnalytics";

export function AnalyticsProvider() {
  return (
    <Suspense fallback={null}>
      <FirebaseAnalytics />
    </Suspense>
  );
}
