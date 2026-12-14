import type { Metadata } from "next";
import { ServiceLandingPage, servicePageMetadata } from "@/lib/servicePage";

export const metadata: Metadata = servicePageMetadata("flutter-development");

export default function FlutterDevelopmentPage() {
  return <ServiceLandingPage slug="flutter-development" />;
}
