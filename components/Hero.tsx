import ActionLabel from "./ActionLabel";
import HeroPortrait from "./HeroPortrait";

export default function Hero() {
  return (
    <HeroPortrait>
      <div className="container-x hero-content">
        <div className="hero-copy">
          <h1 lang="en" className="text-h1 text-field">
            <span>Building the</span>
            <span>web that</span>
            <span>moves.</span>
          </h1>
          <p className="text-body mt-6 max-w-[42ch]">
            On crée des sites web et des animations numériques, y compris avec l’IA.
            On développe des agents IA, on automatise les tâches répétitives et on forme vos équipes.
          </p>
          <a href="#work" className="site-cta hero-action mt-8 font-medium">
            <ActionLabel label="Voir nos projets" />
          </a>
        </div>
      </div>
    </HeroPortrait>
  );
}
