import ActionLabel from "./ActionLabel";
import HeroPortrait from "./HeroPortrait";
import { translate, type Language } from "@/app/languages";

export default function Hero({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  const lines = {
    en: ["Building the", "web that", "moves."],
    fr: ["Un web", "qui prend", "vie."],
    mg: ["Tranonkala", "velominay."],
  }[language];

  return (
    <HeroPortrait description={t(
      "A Malagasy woman examines a translucent blue prism",
      "Une femme malgache observe un prisme bleu translucide",
      "Vehivavy malagasy mijery prisma manga mangarahara",
    )}>
      <div className="container-x hero-content">
        <div className="hero-copy">
          <h1 className="text-h1 text-field">
            {lines.map((line) => <span key={line}>{line} </span>)}
          </h1>
          <p className="text-body mt-6 max-w-[42ch]">
            {t(
              "We build websites and create digital animation, including AI-assisted productions. We develop AI agents, automate repetitive tasks and train your teams.",
              "On crée des sites web et des animations numériques, y compris avec l’IA. On développe des agents IA, on automatise les tâches répétitives et on forme vos équipes.",
              "Manamboatra tranonkala sy sarimiaina nomerika izahay, anisan’izany ny famoronana ampian’ny AI. Mamorona agent AI izahay, manao ny asa miverimberina ho mandeha ho azy ary mampiofana ny ekipanareo.",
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
