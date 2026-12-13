import { localize, translate, type Language } from "./languages";

export const SITE_URL = "https://glo.mg";

export function siteLinks(language: Language) {
  const t = translate.bind(null, language);
  return [
    { path: "/", label: t("Home", "Accueil", "Fandraisana") },
    { path: "/services/", label: t("Services", "Services", "Tolotra") },
    { path: "/about/", label: t("Studio", "Le studio", "Ny studio") },
    { path: "/projets/", label: t("Projects", "Projets", "Tetikasa") },
    { path: "/partenaires/", label: t("Partnerships", "Partenariats", "Fiaraha-miasa") },
    { path: "/carriere/", label: t("Careers", "Carrière", "Asa") },
    { path: "/actualites/", label: t("News", "Actualités", "Vaovao") },
    { path: "/contact/", label: t("Contact", "Contact", "Fifandraisana") },
    { path: "/plan-du-site/", label: t("Site map", "Plan du site", "Sarintanin’ny tranonkala") },
  ].map(({ path, label }) => ({ path: localize(path, language), label }));
}

export function legalLinks(language: Language) {
  const t = translate.bind(null, language);
  return [
    { path: localize("/cgv/", language), label: t("Terms of sale", "CGV", "Fepetra momba ny varotra") },
    { path: localize("/cgu/", language), label: t("Terms of use", "CGU", "Fepetra fampiasana") },
  ];
}
