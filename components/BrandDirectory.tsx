"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { brandDirectory } from "@/app/brands";
import { translate, type Language } from "@/app/languages";

gsap.registerPlugin(ScrollTrigger);

const RADIAL_TICKS = 96;

export default function BrandDirectory({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  const entries = brandDirectory(language);
  const total = entries.length;
  const [active, setActive] = useState(0);
  const current = entries[active];
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: container.current,
          start: "top top+=72",
          end: `+=${total * 360}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          snap: {
            snapTo: (value) => Math.round(value * (total - 1)) / (total - 1),
            duration: { min: 0.15, max: 0.35 },
            ease: "power2.out",
          },
          onUpdate: (self) => {
            const i = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
            setActive((prev) => (prev === i ? prev : i));
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: container, dependencies: [total] },
  );

  const counter = (active + 1).toString().padStart(2, "0");
  const totalLabel = total.toString().padStart(2, "0");

  return (
    <section ref={container} className="brand-directory-section" aria-labelledby="glo-products">
      <div className="brand-directory-header">
        <h2 id="glo-products" className="text-h2">
          {t("Glo products and sites", "Produits et sites Glo", "Vokatra sy tranonkala Glo")}
        </h2>
        <span className="brand-directory-meta">
          {t("Scroll to explore", "Faites défiler pour découvrir", "Mikisafisafisia mba hitety")}
        </span>
      </div>

      <div className="brand-directory-board">
        <ul className="brand-directory-list" role="tablist">
          {entries.map(({ key, name }, i) => (
            <li key={key}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`brand-directory-row ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="brand-directory-num">{(i + 1).toString().padStart(3, "0")}</span>
                <span className="brand-directory-sep" aria-hidden="true">|</span>
                <span className="brand-directory-row-name">{name}</span>
              </button>
            </li>
          ))}
        </ul>

        <RadialStage brand={current} />

        <div className="brand-directory-panel">
          <p className="brand-directory-counter">
            <span>{counter}</span> / {totalLabel}
          </p>
          <p className="brand-directory-caption">{current.label}</p>
          <p className="brand-directory-description">{brandDescription(current.key, language)}</p>
          <div className="brand-directory-footer">
            {current.domain && <span className="brand-directory-domain-tag">{current.domain}</span>}
            <a href={current.href} className="brand-directory-link">
              {current.key === "pensily"
                ? t("Watch the film", "Voir le film", "Jereo ny sarimiaina")
                : current.key === "flavien"
                ? t("Visit the site", "Voir le site", "Jereo ny tranonkala")
                : t("View preview", "Voir l’aperçu", "Jereo ny santionany")}{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function RadialStage({ brand }: { brand: ReturnType<typeof brandDirectory>[number] }) {
  return (
    <div className="brand-directory-stage" aria-hidden="true">
      <svg
        viewBox="-200 -200 400 400"
        className="brand-directory-radial"
        preserveAspectRatio="xMidYMid meet"
      >
        <g className="brand-directory-radial-ticks">
          {Array.from({ length: RADIAL_TICKS }, (_, i) => {
            const angle = (i / RADIAL_TICKS) * 360;
            const length = 28 + Math.abs(Math.sin(i * 0.35)) * 42;
            const opacity = 0.18 + Math.abs(Math.cos(i * 0.21)) * 0.45;
            return (
              <line
                key={i}
                x1="0"
                y1="-130"
                x2="0"
                y2={-(130 + length)}
                stroke="currentColor"
                strokeWidth="0.6"
                opacity={opacity}
                transform={`rotate(${angle})`}
              />
            );
          })}
        </g>
        <circle cx="0" cy="0" r="128" fill="url(#brand-directory-core)" />
        <defs>
          <radialGradient id="brand-directory-core" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#dbe5f5" />
            <stop offset="100%" stopColor="#b8caea" />
          </radialGradient>
        </defs>
      </svg>
      <div className="brand-directory-core" key={brand.key}>
        {brand.image ? (
          <Image
            src={brand.image}
            alt=""
            fill
            sizes="(min-width: 900px) 24vw, 70vw"
            className="brand-directory-core-image"
          />
        ) : (
          <span className="brand-directory-core-letter">{brand.name.charAt(0)}</span>
        )}
      </div>
    </div>
  );
}

function brandDescription(key: string, language: Language) {
  const t = translate.bind(null, language);
  const map: Record<string, string> = {
    guil: t(
      "Table orders, kitchen and till connected in a single tool for Malagasy restaurants.",
      "Commandes en salle, cuisine et caisse reliées dans un seul outil pour les restaurants malgaches.",
      "Baiko an-databatra, lakozia sy kaontera mifandray ao anatin’ny fitaovana iray ho an’ny trano fisakafoanana.",
    ),
    maoutou: t(
      "Rides, deliveries, home services and fleet management for Antananarivo.",
      "Trajets, livraisons, services à domicile et gestion de flotte à Antananarivo.",
      "Fitaterana, fanaterana, tolotra an-trano ary fitantanana fiara ao Antananarivo.",
    ),
    aia: t(
      "Connect households with local artisans for repairs and home work.",
      "Mettre en relation particuliers et artisans locaux pour un dépannage ou des travaux.",
      "Mampifandray tokantrano sy mpanao asa-tanana eo an-toerana.",
    ),
    gasymind: t(
      "Five HR and AI journeys gathered in a single platform for teams.",
      "Cinq parcours RH et IA réunis dans une plateforme unique pour les équipes.",
      "Dingana RH sy AI dimy ao anatin’ny sehatra iray ho an’ny ekipa.",
    ),
    flavien: t(
      "Founder portfolio: a decade of engineering, design and launches in Antananarivo.",
      "Portfolio du fondateur : une décennie de développement, de design et de lancements à Antananarivo.",
      "Portfolio ny mpanorina: folo taona fampandrosoana, famolavolana ary fandefasana ao Antananarivo.",
    ),
    pensily: t(
      "An interactive film that starts in Madagascar and journeys beyond the island.",
      "Un film interactif qui part de Madagascar et voyage au-delà de l’île.",
      "Sarimiaina ifandrimbonana miainga eto Madagasikara ka mitety izao tontolo izao.",
    ),
  };
  return map[key] || "";
}
