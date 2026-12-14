import type { Metadata } from "next";
import { ServiceLandingPage, servicePageMetadata } from "@/lib/servicePage";

export const metadata: Metadata = servicePageMetadata("react-native-development");

export default function ReactNativeDevelopmentPage() {
  return <ServiceLandingPage slug="react-native-development" />;
}
