import type { Metadata } from "next";
import Image from "next/image";
import { brands, type BrandKey } from "@/app/brands";
import AiaRequest from "./AiaRequest";
import BrandMotion from "./BrandMotion";

export function brandMetadata(key: BrandKey): Metadata {
  const { name, domain, label, description, image } = brands[key];
  return {
    title: `${name} · ${label}`,
    description,
    metadataBase: new URL("https://glo.mg"),
    alternates: { canonical: `https://${domain}/` },
    openGraph: { title: name, description, url: `https://${domain}/`, images: [image], locale: "fr_MG" },
    icons: { icon: { url: "/glo-g-icon.svg", type: "image/svg+xml" } },
  };
}

export default function BrandLanding({ brand }: { brand: BrandKey }) {
  const data = brands[brand];
  const contact = `mailto:flavien@glo.mg?subject=${encodeURIComponent(`${data.name} — Demande d’information`)}`;

  return (
    <BrandMotion brand={brand}>
      <header className="brand-bar">
        <a href="#top" className="brand-wordmark inline-flex items-center gap-2">
          {"mark" in data && <Image src={data.mark} alt="" width={28} height={28} />}
          {data.name}
        </a>
        <nav aria-label="Navigation du produit">
          <a href="#apercu">Aperçu</a>
          <a href="#faq">FAQ</a>
          <a href={contact}>Contact ↗</a>
        </nav>
      </header>
      <main id="top">
        <section className="brand-hero">
          <div className="brand-intro">
            <p data-brand-intro className="brand-kicker">{data.label}</p>
            <h1 data-brand-intro>{data.headline}</h1>
            <p data-brand-intro className="brand-description">{data.description}</p>
            <div data-brand-intro className="brand-actions">
              <a className="brand-button" href="#apercu">Voir l’aperçu <span aria-hidden="true">↘</span></a>
              <a className="brand-text-link" href={brand === "aia" ? "#demande" : contact}>{brand === "aia" ? "Présenter mon besoin" : "Nous contacter"} ↗</a>
            </div>
          </div>
          <figure className="brand-hero-media">
            <Image src={data.image} alt={data.imageAlt} fill preload data-brand-cover sizes="(min-width: 850px) 55vw, 100vw" />
          </figure>
        </section>
        <section id="apercu" className="brand-section" data-brand-group>
          <h2 data-brand-item>{brand === "aia" ? "Comment AIA est pensé" : "Découvrez le projet"}</h2>
          <div className={`brand-preview ${"preview" in data ? "brand-preview-with-image" : ""}`}>
            {"preview" in data && <figure className="brand-product-shot" data-brand-item>
              <Image src={data.preview} alt={data.previewAlt} fill sizes="(min-width: 850px) 46vw, 100vw" />
            </figure>}
            <ul className="brand-features">
              {data.features.map(([label, detail]) => (
                <li key={label} data-brand-item><h3>{label}</h3><p>{detail}</p></li>
              ))}
            </ul>
          </div>
          {brand === "aia" && <AiaRequest />}
        </section>
        <section id="faq" className="brand-section brand-faq" data-brand-group>
          <h2 data-brand-item>Questions fréquentes</h2>
          <div>
            {data.questions.map(([question, answer]) => (
              <details key={question} data-brand-item>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="brand-footer">
        <a href="https://glo.mg/fr/projets/">← Les projets de Glo</a>
        {brand === "guil" && <a href="https://unsplash.com/photos/chef-carefully-prepares-plates-for-serving-jNH7zaOLLc8">Photo par Enmanuel Abreu</a>}
        <a href={contact}>Contacter {data.name} ↗</a>
      </footer>
    </BrandMotion>
  );
}
