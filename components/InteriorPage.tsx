import type { ReactNode } from "react";
import { localize, translate, type Language } from "@/app/languages";

export default function InteriorPage({ title, children, language }: { title: string; children: ReactNode; language: Language }) {
  return (
    <main data-logo-color="blue" className="bg-white pb-24 pt-40">
      <div className="container-x">
        <a href={localize("/", language)} className="site-link mb-8 inline-block">← {translate(language, "Home", "Accueil", "Fandraisana")}</a>
        <h1 className="hero-copy text-h1 mb-12 text-field">{title}</h1>
        {children}
      </div>
    </main>
  );
}
