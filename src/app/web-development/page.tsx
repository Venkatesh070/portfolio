import type { Metadata } from "next";
import { ServiceLandingPage, servicePageMetadata } from "@/lib/servicePage";

export const metadata: Metadata = servicePageMetadata("web-development");

export default function WebDevelopmentPage() {
  return <ServiceLandingPage slug="web-development" />;
}
