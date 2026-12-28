import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { languages, localize, type Language } from "./languages";
import { SITE_URL } from "./site-links";
import { slugs as interiorSlugs } from "./Interior";

export const dynamic = "force-static";

const APP_DIR = path.join(process.cwd(), "app");
const DYNAMIC_SOURCES: Record<string, readonly string[]> = { "[slug]": interiorSlugs };
const EXCLUDE = new Set<string>(["/pensily-animation", "/aia", "/gasymind", "/guil", "/maoutou"]);
const NOINDEX_CANONICAL = new Set<string>(["/cgu/", "/cgv/"]);

function scan(dir: string, segments: string[]): string[] {
  let entries: fs.Dirent[];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return []; }
  const out: string[] = [];
  if (entries.some((e) => e.isFile() && /^page\.(t|j)sx?$/.test(e.name))) {
    out.push("/" + segments.filter(Boolean).join("/"));
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (name === "api" || name.startsWith("_") || name.startsWith(".") || name === "node_modules") continue;
    if (name.startsWith("(") && name.endsWith(")")) {
      out.push(...scan(path.join(dir, name), segments));
      continue;
    }
    if (name.startsWith("[") && name.endsWith("]")) {
      const values = DYNAMIC_SOURCES[name];
      if (!values) continue;
      for (const value of values) out.push(...scan(path.join(dir, name), [...segments, value]));
      continue;
    }
    out.push(...scan(path.join(dir, name), [...segments, name]));
  }
  return out;
}

function withTrailingSlash(url: string): string {
  if (!url || url === "/") return "/";
  return url.endsWith("/") ? url : `${url}/`;
}

function parseLocale(url: string): { locale: Language; canonical: string } {
  for (const lang of languages) {
    if (lang === "en") continue;
    const prefix = `/${lang}`;
    if (url === prefix || url === `${prefix}/` || url.startsWith(`${prefix}/`)) {
      const stripped = url.slice(prefix.length) || "/";
      return { locale: lang, canonical: stripped };
    }
  }
  return { locale: "en", canonical: url };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const discovered = scan(APP_DIR, []).map(withTrailingSlash);
  const kept = discovered.filter((url) => !EXCLUDE.has(url.replace(/\/$/, "")));

  const byCanonical = new Map<string, Set<Language>>();
  for (const url of kept) {
    const { locale, canonical } = parseLocale(url);
    if (NOINDEX_CANONICAL.has(canonical)) continue;
    if (!byCanonical.has(canonical)) byCanonical.set(canonical, new Set());
    byCanonical.get(canonical)!.add(locale);
  }

  const entries: MetadataRoute.Sitemap = [];
  for (const [canonical, locales] of byCanonical) {
    const urlByLang: Record<string, string> = {};
    for (const lang of locales) urlByLang[lang] = new URL(localize(canonical, lang), SITE_URL).href;
    const alternates = locales.size > 1 ? { languages: urlByLang } : undefined;
    for (const lang of locales) entries.push({ url: urlByLang[lang], alternates });
  }
  return entries.sort((a, b) => a.url.localeCompare(b.url));
}
