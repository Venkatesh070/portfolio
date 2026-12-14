import type { Metadata } from "next";
import { ServiceLandingPage, servicePageMetadata } from "@/lib/servicePage";

export const metadata: Metadata = servicePageMetadata("nextjs-development");

export default function NextjsDevelopmentPage() {
  return <ServiceLandingPage slug="nextjs-development" />;
}
