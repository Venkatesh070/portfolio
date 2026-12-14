import type { Metadata } from "next";
import { ServiceLandingPage, servicePageMetadata } from "@/lib/servicePage";

export const metadata: Metadata = servicePageMetadata("react-development");

export default function ReactDevelopmentPage() {
  return <ServiceLandingPage slug="react-development" />;
}
