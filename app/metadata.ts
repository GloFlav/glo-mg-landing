import type { Metadata } from "next";
import { languages, localize, translate, type Language } from "./languages";
import { SITE_URL } from "./site-links";

const TWITTER_HANDLE = "@glo_mg";

const localeMap = { en: "en_US", fr: "fr_FR", mg: "mg_MG" } as const;
const alternateLocales = { en: ["fr_FR", "mg_MG"], fr: ["en_US", "mg_MG"], mg: ["en_US", "fr_FR"] } as const;

const commonKeywords = {
  en: ["creative studio Antananarivo", "Madagascar web studio", "AI agents", "digital animation", "workflow automation", "training", "web development"],
  fr: ["studio créatif Antananarivo", "studio web Madagascar", "agents IA", "animation numérique", "automatisation", "formation", "développement web"],
  mg: ["studio famoronana Antananarivo", "studio tranonkala Madagasikara", "agent AI", "sarimiaina nomerika", "fanaovana asa mandeha ho azy", "fiofanana", "fanamboarana tranonkala"],
} as const;

const pageKeywords: Record<string, Record<Language, readonly string[]>> = {
  "/services/": {
    en: ["AI agent development", "custom automations", "team training", "studio services"],
    fr: ["développement d’agents IA", "automatisations sur mesure", "formation équipe", "services studio"],
    mg: ["famoronana agent AI", "automatisation manokana", "fiofanana ekipa", "tolotra studio"],
  },
  "/projets/": {
    en: ["case studies", "portfolio", "client work", "Madagascar digital products"],
    fr: ["études de cas", "portfolio", "réalisations", "produits numériques Madagascar"],
    mg: ["ohatra tetikasa", "portfolio", "asa vita", "vokatra nomerika Madagasikara"],
  },
  "/contact/": {
    en: ["contact Glo", "project brief", "quote", "Antananarivo studio contact"],
    fr: ["contacter Glo", "brief projet", "devis", "contact studio Antananarivo"],
    mg: ["mifandray amin’i Glo", "brief tetikasa", "devis", "fifandraisana studio Antananarivo"],
  },
};

function keywordsFor(language: Language, path: string): string[] {
  return [...commonKeywords[language], ...(pageKeywords[path]?.[language] ?? [])];
}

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
  const localizedPath = localize(path, language);
  const canonicalUrl = new URL(localizedPath, SITE_URL).href;
  const ogImagePath = language === "en" ? "/opengraph-image" : `/${language}/opengraph-image`;
  const ogImages = [{
    url: ogImagePath,
    width: 1200,
    height: 630,
    alt: translate(language,
      "Glo — creative studio in Antananarivo",
      "Glo — studio créatif à Antananarivo",
      "Glo — studio famoronana eto Antananarivo",
    ),
  }];
  return {
    title: name,
    description,
    metadataBase: new URL(SITE_URL),
    applicationName: "Glo",
    authors: [{ name: "Glo Studio", url: SITE_URL }],
    creator: "Glo Studio",
    publisher: "Glo Studio",
    category: "design",
    keywords: keywordsFor(language, path),
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...Object.fromEntries(languages.map((item) => [item, new URL(localize(path, item), SITE_URL).href])),
        "x-default": new URL(path, SITE_URL).href,
      },
    },
    openGraph: {
      title: name,
      description,
      url: canonicalUrl,
      siteName: "Glo",
      locale: localeMap[language],
      alternateLocale: [...alternateLocales[language]],
      type: "website",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [ogImagePath],
    },
    icons: { icon: { url: "/glo-g-icon.svg", type: "image/svg+xml" } },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
