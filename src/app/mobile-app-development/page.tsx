import type { Metadata } from "next";
import { ServiceLandingPage, servicePageMetadata } from "@/lib/servicePage";

export const metadata: Metadata = servicePageMetadata("mobile-app-development");

export default function MobileAppDevelopmentPage() {
  return <ServiceLandingPage slug="mobile-app-development" />;
}
