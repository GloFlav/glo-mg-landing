import Logo from "./Logo";
import { localize, translate, type Language } from "@/app/languages";
import { legalLinks, siteLinks } from "@/app/site-links";

export default function SiteFooter({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  return (
    <footer data-logo-color="white" className="bg-deep py-14 text-white">
      <div className="container-x grid gap-10 md:grid-cols-[1fr_2fr]">
        <a href={localize("/", language)} aria-label={t("Glo, home", "Glo, accueil", "Glo, fandraisana")} className="w-fit"><Logo size={75} /></a>
        <nav aria-label={t("Footer", "Pied de page", "Fanambanin’ny pejy")} className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[...siteLinks(language).slice(1), ...legalLinks(language)].map(({ path, label }) => <a key={path} href={path} className="footer-link">{label}</a>)}
        </nav>
        <p className="text-caption text-white/75">© 2026 Glo studio · Antananarivo</p>
        <a className="footer-link w-fit" href="mailto:flavien@glo.mg">flavien@glo.mg</a>
      </div>
    </footer>
  );
}
