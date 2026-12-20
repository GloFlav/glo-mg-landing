"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { brandDirectory } from "@/app/brands";
import { translate, type Language } from "@/app/languages";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BrandPlatformScene = dynamic(() => import("./BrandPlatformScene"), { ssr: false });

const RADIAL_TICKS = 72;

export default function BrandDirectory({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  const entries = brandDirectory(language);
  const total = entries.length;
  const [active, setActive] = useState(0);
  const current = entries[active];
  const sectionRef = useRef<HTMLElement>(null);

  // Pin the section and advance `active` as the user scrolls through it.
  // Respect reduced-motion: skip pinning, keep hover only.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motionOK: "(prefers-reduced-motion: no-preference) and (min-width: 900px)",
        },
        (ctx) => {
          if (!ctx.conditions?.motionOK) return;
          const section = sectionRef.current;
          if (!section) return;
          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            // One "step" per brand, ~70vh of scroll per step — short enough to feel punchy.
            end: () => `+=${total * window.innerHeight * 0.7}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(total - 1, Math.floor(self.progress * total));
              setActive((prev) => (prev === idx ? prev : idx));
            },
          });
        },
      );
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [total] },
  );

  const counter = (active + 1).toString().padStart(2, "0");
  const totalLabel = total.toString().padStart(2, "0");

  return (
    <section ref={sectionRef} className="brand-directory-section" aria-labelledby="glo-products">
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
        <g>
          {Array.from({ length: RADIAL_TICKS }, (_, i) => {
            const angle = (i / RADIAL_TICKS) * 360;
            const long = i % 6 === 0;
            const length = long ? 22 : 10;
            const opacity = long ? 0.6 : 0.25;
            return (
              <line
                key={i}
                x1="0"
                y1="-170"
                x2="0"
                y2={-(170 + length)}
                stroke="currentColor"
                strokeWidth={long ? 0.8 : 0.5}
                opacity={opacity}
                transform={`rotate(${angle})`}
              />
            );
          })}
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="360 0 0"
            dur="90s"
            repeatCount="indefinite"
          />
        </g>
      </svg>
      <div className="brand-directory-core" key={brand.key}>
        <BrandPlatformScene brandKey={brand.key} />
      </div>
      <span className="brand-directory-reflection" aria-hidden="true" />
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
