import Logo from "./Logo";
import { legalLinks, siteLinks } from "@/app/site-links";

export default function SiteFooter() {
  return (
    <footer data-logo-color="white" className="bg-deep py-14 text-white">
      <div className="container-x grid gap-10 md:grid-cols-[1fr_2fr]">
        <a href="/" aria-label="Glo, accueil" className="w-fit"><Logo size={75} /></a>
        <nav aria-label="Pied de page" className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[...siteLinks.slice(1), ...legalLinks].map(({ path, label }) => <a key={path} href={path} className="footer-link">{label}</a>)}
        </nav>
        <p className="text-caption text-white/75">© 2026 Glo studio · Antananarivo</p>
        <a className="footer-link w-fit" href="mailto:flavien@glo.mg">flavien@glo.mg</a>
      </div>
    </footer>
  );
}
