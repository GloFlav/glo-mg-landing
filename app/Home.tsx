import BrandDirectory from "@/components/BrandDirectory";
import ActionLabel from "@/components/ActionLabel";
import HomeMotion from "@/components/HomeMotion";
import Hero from "@/components/Hero";
import ServiceList from "@/components/ServiceList";
import { FaqSchema } from "@/components/Schema";
import ProjectCatalog from "@/components/ProjectCatalog";

import { audiencesFor, newsFor, projectsFor } from "./content";
import { localize, translate, type Language } from "./languages";
import { serviceQuestionsFor } from "./services";

function homeFaqExtras(language: Language) {
  const t = translate.bind(null, language);
  return [
    {
      question: t("What do you work on?", "Quels types de projets réalisez-vous ?", "Inona avy ny tetikasa ataonareo?"),
      answer: t(
        "We build websites and digital animation, develop AI agents, automate workflows and train teams.",
        "On crée des sites et des animations numériques, on développe des agents IA, on automatise des tâches et on forme les équipes.",
        "Manamboatra tranonkala sy sarimiaina izahay, mamorona agent AI, manampy amin’ny fanaovana asa ho mandeha ho azy ary mampiofana ekipa.",
      ),
    },
    {
      question: t("Do you support agencies?", "Intervenez-vous en renfort d’une agence ?", "Manampy masoivoho ve ianareo?"),
      answer: t(
        "Yes. We can help with technical direction, frontend and backend development, and web 3D.",
        "Oui, sur la direction technique, le développement frontend et backend et la 3D web.",
        "Eny. Manampy amin’ny fitarihana ara-teknika, fanamboarana ny lafiny hita maso sy ny lafiny mpizara, ary ny 3D amin’ny tranonkala izahay.",
      ),
    },
    {
      question: t("How do I start a project?", "Comment démarrer un projet ?", "Ahoana no hanombohana tetikasa?"),
      answer: t(
        "Email your project to flavien@glo.mg.",
        "Décrivez votre projet par e-mail à flavien@glo.mg.",
        "Lazao aminay amin’ny mailaka ny tetikasanao: flavien@glo.mg.",
      ),
    },
  ];
}

export default function Home({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  return (
    <HomeMotion>
      <FaqSchema items={[...serviceQuestionsFor(language), ...homeFaqExtras(language)]} />
      <Hero language={language} />

      <section id="studio" data-reveal data-logo-color="black" className="bg-ice py-[clamp(4rem,9vw,9rem)]">
        <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr]">
          <p data-motion-item className="text-caption">{t("Creative and technical studio · Antananarivo", "Studio créatif et tech · Antananarivo", "Studio famoronana sy teknolojia · Antananarivo")}</p>
          <div data-motion-item>
            <h2 className="text-h2 max-w-[22ch]">{t("From the first sketch to launch.", "Du premier écran à la mise en ligne.", "Manomboka amin’ny kisary voalohany ka hatramin’ny fandefasana an-tserasera.")}</h2>
            <p className="text-body mt-6 max-w-[52ch]">
              {t("Glo is an Antananarivo studio for websites, digital animation, AI agents, automation and team training.", "Glo réunit création et développement à Antananarivo. Le studio réalise des sites web et des animations numériques, développe des agents IA et accompagne vos équipes dans l’automatisation et la prise en main de ces outils.", "Glo dia studio eto Antananarivo. Manamboatra tranonkala sy sarimiaina nomerika izahay, mamorona agent AI, manampy amin’ny fanaovana asa ho mandeha ho azy ary mampiofana ekipa.")}
            </p>
          </div>
        </div>
      </section>

      <section id="services" data-reveal data-logo-color="blue" className="bg-white py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <h2 data-motion-item className="text-h2 mb-8">{t("What we do", "Ce qu’on fait", "Ny asa ataonay")}</h2>
          <ServiceList language={language} />
          <a data-motion-item className="site-link mt-8 inline-block" href={localize("/services/", language)}>{t("Explore our services", "Découvrir nos services", "Jereo ny tolotray")} ↗</a>
        </div>
      </section>

      <section id="work" data-reveal data-logo-color="blue" className="bg-white py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <div data-motion-item className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-h2">{t("Studio projects", "Projets du studio", "Tetikasan’ny studio")}</h2>
            <a href={localize("/projets/", language)} className="site-link">{t("Explore the portfolio", "Voir le portfolio", "Jereo ireo tetikasa")} <span aria-hidden="true">↗</span></a>
          </div>
          <div data-motion-item><ProjectCatalog projects={projectsFor(language)} language={language} /></div>
          <BrandDirectory language={language} />
        </div>
      </section>

      <section id="about" data-reveal data-logo-color="black" className="bg-[color:var(--color-ice)] py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <p data-motion-item className="text-caption mb-4 text-[color:var(--color-field)]">
            {t("How we help", "Accompagnement", "Fomba anampianay")}
          </p>
          <h2 data-motion-item className="text-h2 mb-[clamp(2rem,5vw,4rem)] max-w-[20ch]">
            {t("Startups and agencies", "Startups et agences", "Orinasa vao manomboka sy masoivoho")}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {audiencesFor(language).map((a) => (
              <article
                data-motion-item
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
                  href={localize(a.path, language)}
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
          <div data-motion-item className="mb-[clamp(2rem,4vw,4rem)] flex items-end justify-between gap-6">
            <div>
              <p className="text-caption mb-4 text-[color:var(--color-field)]">
                {t("News", "Actualités", "Vaovao")}
              </p>
              <h2 className="text-h2 max-w-[20ch]">
                {t("Latest from Glo.", "Les dernières nouvelles de Glo.", "Vaovao farany avy amin’ny Glo.")}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {newsFor(language).map((n) => (
              <article
                data-motion-item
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
          <h2 data-motion-item className="text-h2">{t("Frequently asked questions", "Questions fréquentes", "Fanontaniana matetika")}</h2>
          <div className="divide-y divide-navy/20 border-y border-navy/20">
            {serviceQuestionsFor(language).map(({ question, answer }) => (
              <details data-motion-item className="py-5" key={question}>
                <summary className="cursor-pointer font-medium">{question}</summary>
                <p className="text-body mt-3">{answer}</p>
              </details>
            ))}
            <details data-motion-item className="py-5">
              <summary className="cursor-pointer font-medium">{t("What do you work on?", "Quels types de projets réalisez-vous ?", "Inona avy ny tetikasa ataonareo?")}</summary>
              <p className="text-body mt-3">{t("We build websites and digital animation, develop AI agents, automate workflows and train teams.", "On crée des sites et des animations numériques, on développe des agents IA, on automatise des tâches et on forme les équipes.", "Manamboatra tranonkala sy sarimiaina izahay, mamorona agent AI, manampy amin’ny fanaovana asa ho mandeha ho azy ary mampiofana ekipa.")}</p>
            </details>
            <details data-motion-item className="py-5">
              <summary className="cursor-pointer font-medium">{t("Do you support agencies?", "Intervenez-vous en renfort d’une agence ?", "Manampy masoivoho ve ianareo?")}</summary>
              <p className="text-body mt-3">{t("Yes. We can help with technical direction, frontend and backend development, and web 3D.", "Oui, sur la direction technique, le développement frontend et backend et la 3D web.", "Eny. Manampy amin’ny fitarihana ara-teknika, fanamboarana ny lafiny hita maso sy ny lafiny mpizara, ary ny 3D amin’ny tranonkala izahay.")}</p>
            </details>
            <details data-motion-item className="py-5">
              <summary className="cursor-pointer font-medium">{t("How do I start a project?", "Comment démarrer un projet ?", "Ahoana no hanombohana tetikasa?")}</summary>
              <p className="text-body mt-3">{t("Email us about your project at", "Décrivez votre projet par e-mail à", "Lazao aminay amin’ny mailaka ny tetikasanao")} <a className="underline" href="mailto:flavien@glo.mg">flavien@glo.mg</a>.</p>
            </details>
          </div>
        </div>
      </section>

      <section
        data-logo-color="white"
        id="contact"
        data-reveal
        className="bg-[color:var(--color-deep)] py-[clamp(3rem,6vw,5rem)] text-white"
      >
        <div className="container-x">
          <div data-motion-item className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-caption mb-4 text-white/60">{t("Contact", "Contact", "Fifandraisana")}</p>
              <h2 className="text-h1 max-w-[18ch] text-white">
                {t("Let’s talk about your project.", "Parlons de votre projet.", "Andao hiresaka momba ny tetikasanao.")}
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
    </HomeMotion>
  );
}
