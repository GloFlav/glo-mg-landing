"use client";

import { usePathname } from "next/navigation";
import { languages, localize, translate, type Language } from "@/app/languages";

const names = { en: "English", fr: "Français", mg: "Malagasy" };

export default function LanguageSwitcher({ language }: { language: Language }) {
  const pathname = usePathname() || "/";
  const route = pathname.replace(/^\/(?:fr|mg)(?=\/|$)/, "") || "/";
  return (
    <nav aria-label={translate(language, "Language", "Langue", "Fiteny")} className="flex items-center gap-1 rounded-md border border-navy/15 bg-white p-1 text-navy">
      {languages.map((option) => (
        <a
          key={option}
          href={localize(route, option)}
          hrefLang={option}
          lang={option}
          aria-label={names[option]}
          aria-current={language === option ? "true" : undefined}
          className={`rounded px-1.5 py-1 text-xs font-medium transition hover:bg-ice ${language === option ? "bg-field text-white hover:bg-deep" : ""}`}
        >
          {option.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
