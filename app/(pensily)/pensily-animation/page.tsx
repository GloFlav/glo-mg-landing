import type { Metadata } from "next";
import PensilyFilm from "./PensilyFilm";
import "./pensily.css";

const title = "Pensily Animation · Studio d’animation à Madagascar";
const description = "Un studio d’animation à Madagascar. Découvrez notre premier film interactif, des paysages de l’île aux histoires qui voyagent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://pensily-animation.glo.mg/" },
  openGraph: { title, description, url: "https://pensily-animation.glo.mg/", images: ["https://pensily-animation.glo.mg/pensily/scene-poster.webp"] },
};

const contact = "mailto:flavien@glo.mg?subject=Pensily%20Animation";
export default function PensilyPage() {
  return (
    <div className="pensily-page">
      <header className="pensily-header">
        <a className="pensily-mark" href="#film">pensily<span>✳</span></a>
        <a href={contact}>Parlons animation <span aria-hidden="true">↗</span></a>
      </header>
      <main>
        <PensilyFilm />
        <section className="pensily-studio" aria-labelledby="studio-title">
          <h2 id="studio-title">Des histoires qui voyagent.</h2>
          <div>
            <p>Pensily crée des films courts, du motion design et des scènes interactives. Notre point de départ est Madagascar. La destination dépend de l’histoire que vous voulez raconter.</p>
            <a href={contact}>Présenter un projet <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer className="pensily-footer"><a href="https://glo.mg/fr/">← Studio Glo</a><span>Pensily Animation · Madagascar</span></footer>
    </div>
  );
}
