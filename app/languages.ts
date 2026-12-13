export const languages = ["en", "fr", "mg"] as const;
export type Language = typeof languages[number];

export function localize(path: string, language: Language) {
  return language === "en" ? path : `/${language}${path}`;
}

export function translate(language: Language, en: string, fr: string, mg: string) {
  return { en, fr, mg }[language];
}
