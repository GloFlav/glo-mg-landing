import ActionLabel from "@/components/ActionLabel";
import Hero from "@/components/Hero";
import ProjectCatalog from "@/components/ProjectCatalog";

import { AUDIENCES, NEWS, PROJECTS } from "./content";

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="studio" data-reveal data-logo-color="black" className="bg-ice py-[clamp(4rem,9vw,9rem)]">
        <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr]">
          <p className="text-caption">Studio créatif et tech · Antananarivo</p>
          <div>
            <h2 className="text-h2 max-w-[22ch]">Du premier écran à la mise en ligne.</h2>
            <p className="text-body mt-6 max-w-[52ch]">
              Glo réunit création et développement à Antananarivo. Le studio réalise des sites web et des animations numériques, développe des agents IA et accompagne vos équipes dans l’automatisation et la prise en main de ces outils.
            </p>
          </div>
        </div>
      </section>

      <section id="work" data-reveal data-logo-color="blue" className="bg-white py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-h2">Projets du studio</h2>
            <a href="/projets/" className="site-link">Voir le portfolio <span aria-hidden="true">↗</span></a>
          </div>
          <ProjectCatalog projects={PROJECTS} />
        </div>
      </section>

      <section id="about" data-reveal data-logo-color="black" className="bg-[color:var(--color-ice)] py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <p className="text-caption mb-4 text-[color:var(--color-field)]">
            Accompagnement
          </p>
          <h2 className="text-h2 mb-[clamp(2rem,5vw,4rem)] max-w-[20ch]">
            Startups et agences
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {AUDIENCES.map((a) => (
              <article
                key={a.label}
                className="flex flex-col justify-between rounded-2xl bg-white p-8 transition hover:shadow-lg md:p-10"
              >
                <div>
                  <p className="text-caption mb-4 text-[color:var(--color-field)]">{a.label}</p>
                  <h3 className="text-h2 mb-6 max-w-[16ch]">{a.title}</h3>
                  <p className="text-body max-w-[42ch] text-[color:var(--color-navy)]/70">
                    {a.description}
                  </p>
                </div>
                <a
                  href={a.label === "For Agencies" ? "/partenaires/" : "/contact/"}
                  className="site-cta mt-8 self-start text-sm font-medium"
                >
                  <ActionLabel label={a.cta} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* News feed */}
      <section id="news" data-reveal data-logo-color="blue" className="bg-white py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <div className="mb-[clamp(2rem,4vw,4rem)] flex items-end justify-between gap-6">
            <div>
              <p className="text-caption mb-4 text-[color:var(--color-field)]">
                Actualités
              </p>
              <h2 className="text-h2 max-w-[20ch]">
                Les dernières nouvelles de Glo.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS.map((n) => (
              <article
                key={n.title}
                className="news-entry flex flex-col gap-4 border-t border-hairline pt-6"
              >
                <p className="text-caption text-[color:var(--color-navy)]/60">{n.date}</p>
                <h3 className="text-h3">
                  {n.title}
                </h3>
                <p className="text-body text-[color:var(--color-navy)]/70">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" data-reveal data-logo-color="black" className="bg-ice py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-h2">Questions fréquentes</h2>
          <div className="divide-y divide-navy/20 border-y border-navy/20">
            <details className="py-5">
              <summary className="cursor-pointer font-medium">Quels types de projets réalisez-vous ?</summary>
              <p className="text-body mt-3">Des sites web, des produits SaaS, des back-offices et des expériences 3D pour le web.</p>
            </details>
            <details className="py-5">
              <summary className="cursor-pointer font-medium">Intervenez-vous en renfort d’une agence ?</summary>
              <p className="text-body mt-3">Oui, sur la direction technique, le développement frontend et backend et la 3D web.</p>
            </details>
            <details className="py-5">
              <summary className="cursor-pointer font-medium">Comment démarrer un projet ?</summary>
              <p className="text-body mt-3">Décrivez votre projet par e-mail à <a className="underline" href="mailto:flavien@glo.mg">flavien@glo.mg</a>.</p>
            </details>
          </div>
        </div>
      </section>

      <section
        data-logo-color="white"
        id="contact"
        className="bg-[color:var(--color-deep)] py-[clamp(3rem,6vw,5rem)] text-white"
      >
        <div className="container-x">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-caption mb-4 text-white/60">Contact</p>
              <h2 className="text-h1 max-w-[18ch] text-white">
                Parlons de votre projet.
              </h2>
            </div>
            <a
              href="mailto:flavien@glo.mg"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-medium text-[color:var(--color-deep)] transition hover:bg-[color:var(--color-ice)]"
            >
              flavien@glo.mg
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
