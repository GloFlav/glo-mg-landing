import type { Metadata } from "next";
import PensilyFilm from "./PensilyFilm";
import "./pensily.css";

const title = "Pensily Animation · Studio d’animation à Madagascar";
const description = "Un studio d’animation à Madagascar. Découvrez notre premier film interactif, des paysages de l’île aux histoires qui voyagent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://pensily-animation.glo.mg/" },
  openGraph: { title, description, url: "https://pensily-animation.glo.mg/", images: ["https://pensily-animation.glo.mg/pensily/morondava.webp"] },
};

const contact = "mailto:flavien@glo.mg?subject=Pensily%20Animation";
const photographs = [
  { file: "Walking_the_Avenue_of_the_Baobabs.jpg", title: "L’allée des baobabs", author: "Gavinevans", licence: "CC BY-SA 3.0", terms: "by-sa/3.0" },
  { file: "Sarety.Masoandro_mody.jpg", title: "Sarety au coucher du soleil", author: "Andriantsoa Mickael", licence: "CC BY-SA 4.0", terms: "by-sa/4.0" },
  { file: "Allée_de_Baobab_au_coucher_de_soleil,_Madagascar.jpg", title: "L’horizon de Morondava", author: "Cactus0625", licence: "CC BY-SA 4.0", terms: "by-sa/4.0" },
  { file: "Ravinala_de_Madagascar_novembre_2024.jpg", title: "Ravinala", author: "Quinze2001", licence: "CC0 1.0", terms: "zero/1.0" },
  { file: "Ring-tailed_lemur_(Lemur_catta).jpg", title: "Maki", author: "Charles J. Sharp", licence: "CC BY-SA 4.0", terms: "by-sa/4.0" },
];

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
      <details className="pensily-credits">
        <summary>Crédits photographiques</summary>
        <p>Photographies recadrées et étalonnées pour la traversée.</p>
        <ul>
          {photographs.map(({ file, title, author, licence, terms }) => (
            <li key={file}>
              <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`}>{title}</a>
              {" · "}{author}{" · "}<a href={`https://creativecommons.org/${terms.startsWith("zero") ? "publicdomain" : "licenses"}/${terms}/`}>{licence}</a>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
