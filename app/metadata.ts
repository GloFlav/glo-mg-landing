import type { Metadata } from "next";
import { languages, localize, translate, type Language } from "./languages";
import { SITE_URL } from "./site-links";

export function siteMetadata(language: Language, path = "/", title?: string, noIndex = false): Metadata {
  const description = translate(language,
    "Creative studio in Antananarivo. Web development, digital and AI animation, AI agents, automation and training.",
    "Studio créatif à Antananarivo. Création web, animation numérique et IA, agents IA, automatisation et formation.",
    "Studio famoronana eto Antananarivo. Fanamboarana tranonkala, sarimiaina nomerika sy AI, agent AI, fanaovana asa ho mandeha ho azy ary fiofanana.",
  );
  const name = title ? `${title} · Glo` : translate(language,
    "Glo — Building the web that moves",
    "Glo — Création web, animation et IA",
    "Glo — Tranonkala, sarimiaina ary AI",
  );
  return {
    title: name,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: localize(path, language),
      languages: { ...Object.fromEntries(languages.map((item) => [item, localize(path, item)])), "x-default": path },
    },
    openGraph: { title: name, description, url: localize(path, language), siteName: "Glo", locale: translate(language, "en_US", "fr_FR", "mg_MG"), type: "website" },
    icons: { icon: { url: "/glo-g-icon.svg", type: "image/svg+xml" } },
    ...(noIndex && { robots: { index: false } }),
  };
}
