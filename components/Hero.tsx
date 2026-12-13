import ActionLabel from "./ActionLabel";
import HeroPortrait from "./HeroPortrait";
import { translate, type Language } from "@/app/languages";

export default function Hero({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  const lines = {
    en: ["Build today.", "Grow together."],
    fr: ["Construire", "aujourd’hui.", "Évoluer ensemble."],
    mg: ["Manorina anio.", "Mivoatra miaraka."],
  }[language];

  return (
    <HeroPortrait description={t(
      "A Malagasy woman examines a translucent blue prism",
      "Une femme malgache observe un prisme bleu translucide",
      "Vehivavy malagasy mijery prisma manga mangarahara",
    )}>
      <div className="container-x hero-content">
        <div className={language === "fr" ? "hero-copy hero-copy-fr" : "hero-copy"}>
          <h1 className="text-h1 text-field">
            {lines.map((line) => <span key={line}>{line} </span>)}
          </h1>
          <p className="text-body mt-6 max-w-[42ch]">
            {t(
              "We start with what you need, build it with you and help you make it your own.",
              "On part de vos besoins, on construit avec vous et on vous aide à faire évoluer ce qu’on a créé ensemble.",
              "Miainga amin’izay ilainao izahay, miara-mamorona aminao ary manampy anao hampivoatra izay vitantsika miaraka.",
            )}
          </p>
          <a href="#work" className="site-cta hero-action mt-8 font-medium">
            <ActionLabel label={t("See our work", "Voir nos projets", "Jereo ny asanay")} />
          </a>
        </div>
      </div>
    </HeroPortrait>
  );
}
