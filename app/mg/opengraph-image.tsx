import { altFor, ogContentType, ogSize, renderOgImage } from "../og-shared";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = altFor("mg");

export default function Image() {
  return renderOgImage("mg");
}
