import type { ReactNode } from "react";
import { localize, translate, type Language } from "@/app/languages";
import { SITE_URL } from "@/app/site-links";
import { BreadcrumbSchema } from "@/components/Schema";

export default function InteriorPage({
  title,
  children,
  language,
  path,
}: {
  title: string;
  children: ReactNode;
  language: Language;
  path?: string;
}) {
  const homeUrl = new URL(localize("/", language), SITE_URL).href;
  const breadcrumb = [
    { name: translate(language, "Home", "Accueil", "Fandraisana"), url: homeUrl },
    ...(path ? [{ name: title, url: new URL(localize(path, language), SITE_URL).href }] : []),
  ];
  return (
    <main data-logo-color="blue" className="bg-white pb-24 pt-40">
      <BreadcrumbSchema items={breadcrumb} />
      <div className="container-x">
        <a href={localize("/", language)} className="site-link mb-8 inline-block">← {translate(language, "Home", "Accueil", "Fandraisana")}</a>
        <h1 className="hero-copy text-h1 mb-12 text-field">{title}</h1>
        {children}
      </div>
    </main>
  );
}
