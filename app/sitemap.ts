import type { MetadataRoute } from "next";
import { SITE_URL, siteLinks } from "./site-links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteLinks.map(({ path }) => ({ url: new URL(path, SITE_URL).href }));
}
