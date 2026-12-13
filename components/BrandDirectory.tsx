import { brandDirectory } from "@/app/brands";
import { translate, type Language } from "@/app/languages";

export default function BrandDirectory({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  return (
    <section className="mt-14" aria-labelledby="glo-products">
      <h2 id="glo-products" className="text-h2 mb-6">{t("Glo products and sites", "Produits et sites Glo", "Vokatra sy tranonkala Glo")}</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {brandDirectory(language).map(({ key, name, href, label, domain }) => (
          <li key={key}>
            <div className={`brand-directory-card directory-${key}`}>
              <span className="text-caption">{label}</span>
              <strong className="text-h3">{name}</strong>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a href={href} className="brand-directory-action">{key === "flavien" ? t("Visit the site", "Voir le site", "Jereo ny tranonkala") : t("View preview", "Voir l’aperçu", "Jereo ny santionany")} <span aria-hidden="true">↗</span></a>
                {domain && <a href={`https://${domain}/`} className="text-xs underline underline-offset-3">{domain}</a>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
