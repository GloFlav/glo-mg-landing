import type { Metadata } from "next";
import { languages, localize, translate, type Language } from "./languages";
import { SITE_URL } from "./site-links";

export function siteMetadata(language: Language, path = "/", title?: string, noIndex = false): Metadata {
  const studioDescription = translate(language,
    "Creative studio in Antananarivo. Web development, digital and AI animation, AI agents, automation and training.",
    "Studio créatif à Antananarivo. Création web, animation numérique et IA, agents IA, automatisation et formation.",
    "Studio famoronana eto Antananarivo. Fanamboarana tranonkala, sarimiaina nomerika sy AI, agent AI, fanaovana asa ho mandeha ho azy ary fiofanana.",
  );
  const description = new Map([
    ["/projets/", translate(language, "Explore the websites and digital products Glo helped create, and see the studio’s role as a contributor.", "Découvrez les sites et produits numériques auxquels Glo a contribué et le rôle du studio dans leur création.", "Jereo ireo tranonkala sy vokatra nomerika nandraisan’i Glo anjara.")],
    ["/services/", translate(language, "Discover Glo’s services in digital animation, AI agents, workflow automation, team training and web development.", "Découvrez les services de Glo en animation numérique, agents IA, automatisation, formation et création web.", "Jereo ny tolotr’i Glo amin’ny sarimiaina nomerika, agent AI, fanaovana asa ho mandeha ho azy, fiofanana ary fanamboarana tranonkala.")],
    ["/contact/", translate(language, "Contact Glo in Antananarivo about a project, a partnership or training for your team.", "Contactez Glo à Antananarivo pour un projet, un partenariat ou une formation.", "Mifandraisa amin’i Glo eto Antananarivo momba ny tetikasa, fiaraha-miasa na fiofanana.")],
  ]).get(path) ?? studioDescription;
  const name = title ? `${title} · Glo` : translate(language,
    "Glo — Creative studio in Antananarivo",
    "Glo — Studio créatif à Antananarivo",
    "Glo — Studio famoronana eto Antananarivo",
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
