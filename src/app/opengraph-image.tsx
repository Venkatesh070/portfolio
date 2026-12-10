import { createOgImage, ogSize } from "@/lib/og-image";

export const alt = "Venkatesh Thanneeru, freelance mobile and web application developer.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage();
}
