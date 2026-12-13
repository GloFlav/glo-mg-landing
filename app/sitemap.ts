import type { MetadataRoute } from "next";
import { brands } from "./brands";
import { languages, localize } from "./languages";
import { SITE_URL, siteLinks } from "./site-links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const localized = siteLinks("en").flatMap(({ path }) => {
    const urls = Object.fromEntries(languages.map((language) => [language, new URL(localize(path, language), SITE_URL).href]));
    return languages.map((language) => ({ url: urls[language], alternates: { languages: urls } }));
  });
  return [...localized, ...Object.keys(brands).map((key) => ({ url: new URL(`/${key}/`, SITE_URL).href }))];
}
