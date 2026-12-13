import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ActionLabel from "@/components/ActionLabel";
import InteriorPage from "@/components/InteriorPage";
import ProjectCatalog from "@/components/ProjectCatalog";
import { NEWS, PROJECTS } from "../content";

const pages = new Map([
  ["about", { title: "Le studio Glo", text: "Basé à Antananarivo, Glo conçoit et développe des sites, des produits web et des expériences 3D. Nous accompagnons aussi bien les startups qui préparent une première version que les agences qui cherchent un renfort technique.", action: "Parler de votre projet" }],
  ["partenaires", { title: "Partenariats", text: "Glo accompagne les agences sur la direction technique, le développement frontend et backend et la 3D web. Écrivez-nous avec le contexte du projet et le rôle que vous souhaitez nous confier.", action: "Proposer une collaboration" }],
  ["carriere", { title: "Carrière", text: "Vous souhaitez travailler avec Glo ? Présentez-vous et joignez un lien vers votre portfolio ou vos réalisations.", action: "Contacter le studio" }],
  ["projets", { title: "Portfolio" }],
  ["actualites", { title: "Actualités" }],
  ["cgv", { title: "Conditions générales de vente", legal: true }],
  ["cgu", { title: "Conditions générales d’utilisation", legal: true }],
] as const);

type Slug = "about" | "partenaires" | "carriere" | "projets" | "actualites" | "cgv" | "cgu";
type Page = { title: string; text?: string; action?: string; legal?: boolean };
type Props = { params: Promise<{ slug: Slug }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(pages.keys(), (slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page: Page | undefined = pages.get((await params).slug);
  if (!page) return {};
  return { title: `${page.title} · Glo`, ...(page.legal && { robots: { index: false } }) };
}

export default async function StudioPage({ params }: Props) {
  const { slug } = await params;
  const page: Page | undefined = pages.get(slug);
  if (!page) notFound();

  return (
    <InteriorPage title={page.title}>
      {slug === "projets" && <ProjectCatalog projects={PROJECTS} />}
      {slug === "actualites" && (
        <div className="grid gap-4 md:grid-cols-3">
          {NEWS.map(({ title, date, excerpt }) => (
            <article key={title} className="site-card">
              <p className="text-caption mb-4">{date}</p>
              <h2 className="text-h3 mb-4">{title}</h2>
              <p className="text-body">{excerpt}</p>
            </article>
          ))}
        </div>
      )}
      {page.legal && (
        <p className="text-body max-w-xl">
          Document en préparation. Pour toute question, écrivez à <a className="site-link" href="mailto:flavien@glo.mg">flavien@glo.mg</a>.
        </p>
      )}
      {page.text && (
        <div className="max-w-2xl">
          <p className="text-h3">{page.text}</p>
          <a href="/contact/" className="site-cta mt-8 inline-flex"><ActionLabel label={page.action ?? "Contact"} /></a>
        </div>
      )}
    </InteriorPage>
  );
}
