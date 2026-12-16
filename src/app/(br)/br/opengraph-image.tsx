import { CONTENT } from "@/lib/content";
import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

export const alt = CONTENT.pt.brand;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(CONTENT.pt);
}
