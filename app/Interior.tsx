import { notFound } from "next/navigation";
import BrandDirectory from "@/components/BrandDirectory";
import ActionLabel from "@/components/ActionLabel";
import ContactForm from "@/components/ContactForm";
import InteriorPage from "@/components/InteriorPage";
import ServiceList from "@/components/ServiceList";
import ProjectCatalog from "@/components/ProjectCatalog";
import { newsFor, projectsFor } from "./content";
import { localize, translate, type Language } from "./languages";
import { serviceQuestionsFor } from "./services";
import { legalLinks, siteLinks } from "./site-links";

export const slugs = ["about", "services", "partenaires", "carriere", "projets", "actualites", "contact", "plan-du-site", "cgv", "cgu"];

export function pageTitle(slug: string, language: Language) {
  const t = translate.bind(null, language);
  return new Map([
    ["about", t("About Glo", "Le studio Glo", "Momba an’i Glo")],
    ["partenaires", t("Partnerships", "Partenariats", "Fiaraha-miasa")],
    ["carriere", t("Careers", "Carrière", "Asa")],
    ["services", t("Our services", "Nos services", "Ny tolotray")],
    ["projets", t("Portfolio", "Portfolio", "Ireo tetikasanay")],
    ["actualites", t("News", "Actualités", "Vaovao")],
    ["contact", t("Contact", "Contact", "Fifandraisana")],
    ["plan-du-site", t("Site map", "Plan du site", "Sarintanin’ny tranonkala")],
    ["cgv", t("Terms of sale", "Conditions générales de vente", "Fepetra ankapobeny momba ny varotra")],
    ["cgu", t("Terms of use", "Conditions générales d’utilisation", "Fepetra ankapobeny momba ny fampiasana")],
  ]).get(slug);
}

export default function Interior({ slug, language }: { slug: string; language: Language }) {
  const t = translate.bind(null, language);
  const title = pageTitle(slug, language);
  if (!title) notFound();
  const intro = new Map([
    ["about", t(
      "Based in Antananarivo, Glo builds websites and creates digital animation. We develop AI agents, automate workflows and train teams to use these tools.",
      "Basé à Antananarivo, Glo réalise des sites web et des animations numériques. On développe des agents IA, on automatise des tâches et on forme vos équipes à ces outils.",
      "Eto Antananarivo no misy an’i Glo. Manamboatra tranonkala sy sarimiaina nomerika izahay, mamorona agent AI, manampy amin’ny fanaovana asa ho mandeha ho azy ary mampiofana ekipa.",
    )],
    ["partenaires", t(
      "Glo supports agencies with technical direction, frontend and backend development and web 3D. Tell us about the project and where you need help.",
      "Glo accompagne les agences en direction technique, développement frontend et backend, et 3D web. Écrivez-nous avec le contexte du projet et le rôle que vous souhaitez nous confier.",
      "Manampy masoivoho amin’ny fitarihana ara-teknika, fanamboarana tranonkala ary 3D i Glo. Lazao aminay ny tetikasanao sy ny fanampiana ilainao.",
    )],
    ["carriere", t(
      "Want to work with Glo? Tell us about yourself and send a link to your portfolio or recent work.",
      "Vous souhaitez travailler avec Glo ? Présentez-vous et joignez un lien vers votre portfolio ou vos réalisations.",
      "Te hiara-miasa amin’i Glo ve ianao? Ampahafantaro anay ny momba anao ary alefaso ny rohy mankany amin’ny portfolio na ny asa vitanao.",
    )],
  ]).get(slug);

  return (
    <InteriorPage title={title} language={language} path={`/${slug}/`}>
      {intro && <div className="max-w-2xl">
        <p className="text-h3">{intro}</p>
        <a href={localize("/contact/", language)} className="site-cta mt-8"><ActionLabel label={t("Contact Glo", "Contacter Glo", "Mifandraisa amin’i Glo")} /></a>
      </div>}
      {slug === "services" && <div>
        <ServiceList language={language} />
        <section aria-labelledby="service-questions" className="mt-16 grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 id="service-questions" className="text-h2">{t("Questions about our services", "Vos questions sur nos services", "Fanontaniana momba ny tolotray")}</h2>
          <dl className="divide-y divide-navy/20 border-y border-navy/20">
            {serviceQuestionsFor(language).map(({ question, answer }) => (
              <div key={question} className="py-5">
                <dt className="text-h3 mb-3">{question}</dt>
                <dd className="text-body max-w-[65ch]">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        <a href={localize("/contact/", language)} className="site-cta mt-8"><ActionLabel label={t("Discuss your project", "Parler de votre projet", "Hiresaka ny tetikasanao")} /></a>
      </div>}
      {slug === "projets" && <>
        <ProjectCatalog projects={projectsFor(language)} language={language} />
        <BrandDirectory language={language} />
      </>}
      {slug === "actualites" && <div className="grid gap-4 md:grid-cols-3">
        {newsFor(language).map(({ title, date, excerpt }) => <article key={title} className="site-card">
          <p className="text-caption mb-4">{date}</p>
          <h2 className="text-h3 mb-4">{title}</h2>
          <p className="text-body">{excerpt}</p>
        </article>)}
      </div>}
      {slug === "contact" && <div className="grid items-start gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-h2 mb-5">{t("Let’s talk about your project.", "Parlons de votre projet.", "Andao hiresaka momba ny tetikasanao.")}</h2>
          <a className="site-link" href="mailto:flavien@glo.mg">flavien@glo.mg</a>
          <p className="text-body mt-4">{t("Antananarivo, Madagascar", "Antananarivo, Madagascar", "Antananarivo, Madagasikara")}</p>
        </div>
        <ContactForm language={language} />
      </div>}
      {slug === "plan-du-site" && <nav aria-label={title}>
        <ul className="link-directory">
          {[...siteLinks(language), ...legalLinks(language)].filter(({ path }) => path !== localize("/plan-du-site/", language)).map(({ path, label }) => (
            <li key={path}><a href={path} className="site-link">{label}</a></li>
          ))}
        </ul>
        <a className="site-link mt-6 inline-block" href="/sitemap.xml">{t("XML sitemap", "Plan du site XML", "Sarintanin’ny tranonkala XML")} ↗</a>
      </nav>}
      {(slug === "cgv" || slug === "cgu") && <p className="text-body max-w-xl">
        {t("Document in preparation. For questions, email", "Document en préparation. Pour toute question, écrivez à", "Eo am-panomanana ity antontan-taratasy ity. Raha manana fanontaniana ianao dia manorata amin’ny")}{" "}
        <a className="site-link" href="mailto:flavien@glo.mg">flavien@glo.mg</a>.
      </p>}
    </InteriorPage>
  );
}
