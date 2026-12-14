import { createOgImage, ogSize } from "@/lib/og-image";

export const alt = "Venkatesh Thanneeru, Web and Mobile App Developer.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage();
}
