import { languages, localize, translate, type Language } from "@/app/languages";
import { servicesFor } from "@/app/services";
import { SITE_URL } from "@/app/site-links";

function Jsonld({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const STUDIO_ID = `${SITE_URL}/#studio`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

function studioDescription(language: Language) {
  return translate(
    language,
    "Glo is a creative and technical studio in Antananarivo, Madagascar, offering training on AI, automation and digital tools, as well as websites, digital animation, AI agents and workflow automation for teams in Madagascar and worldwide.",
    "Glo est un studio créatif et technique basé à Antananarivo, à Madagascar. On forme vos équipes à l’IA, à l’automatisation et aux outils numériques, et on réalise sites web, animations numériques, agents IA et automatisations pour clients à Madagascar et à l’international.",
    "Glo dia studio famoronana sy teknolojia eto Antananarivo, Madagasikara. Mampiofana ny ekipa amin’ny AI, ny fanaovana asa ho mandeha ho azy sy ny fitaovana nomerika izahay, ary manamboatra tranonkala, sarimiaina nomerika, agent AI ho an’ny mpanjifa eto Madagasikara sy manerantany.",
  );
}

function knowsAboutTopics(language: Language) {
  return [
    translate(language, "AI training", "Formation IA", "Fiofanana AI"),
    translate(language, "Digital training", "Formation numérique", "Fiofanana nomerika"),
    translate(language, "Workflow automation training", "Formation automatisation", "Fiofanana fanaovana asa ho mandeha ho azy"),
    translate(language, "Web development", "Création de sites web", "Fanamboarana tranonkala"),
    translate(language, "Digital animation", "Animation numérique", "Sarimiaina nomerika"),
    translate(language, "AI agents", "Agents IA", "Agent AI"),
    translate(language, "Workflow automation", "Automatisation de processus", "Fanaovana asa ho mandeha ho azy"),
    translate(language, "Digital transformation", "Transformation numérique", "Fiovana nomerika"),
    translate(language, "Generative AI", "IA générative", "AI mamorona"),
  ];
}

function siteGraph(language: Language) {
  const localeUrls = Object.fromEntries(
    languages.map((lang) => [lang, new URL(localize("/", lang), SITE_URL).href]),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
        "@id": STUDIO_ID,
        name: "Glo",
        legalName: "Glo",
        alternateName: ["glo.mg", "Glo Studio"],
        url: SITE_URL,
        logo: `${SITE_URL}/glo-g-icon.svg`,
        image: `${SITE_URL}/opengraph-image`,
        description: studioDescription(language),
        email: "flavien@glo.mg",
        slogan: translate(
          language,
          "Creative studio, built from Madagascar.",
          "Studio créatif, depuis Madagascar.",
          "Studio famoronana, avy eto Madagasikara.",
        ),
        founder: { "@id": FOUNDER_ID },
        foundingLocation: {
          "@type": "Place",
          name: "Antananarivo, Madagascar",
        },
        areaServed: [
          { "@type": "Country", name: "Madagascar" },
          { "@type": "Place", name: "Worldwide" },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antananarivo",
          addressRegion: "Analamanga",
          postalCode: "101",
          addressCountry: "MG",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -18.8792,
          longitude: 47.5079,
        },
        knowsAbout: knowsAboutTopics(language),
        serviceType: translate(
          language,
          "Training in AI, automation and digital tools; web development; digital animation; AI agents",
          "Formation IA, automatisation et outils numériques ; création web ; animation numérique ; agents IA",
          "Fiofanana AI, fanaovana asa ho mandeha ho azy sy fitaovana nomerika; fanamboarana tranonkala; sarimiaina nomerika; agent AI",
        ),
        knowsLanguage: [
          { "@type": "Language", name: "French", alternateName: "fr" },
          { "@type": "Language", name: "English", alternateName: "en" },
          { "@type": "Language", name: "Malagasy", alternateName: "mg" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: "flavien@glo.mg",
          contactType: "customer service",
          availableLanguage: ["French", "English", "Malagasy"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: translate(language, "Services", "Services", "Tolotra"),
          itemListElement: servicesFor(language).map(({ name, description }, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name,
              description,
              provider: { "@id": STUDIO_ID },
              areaServed: [
                { "@type": "Country", name: "Madagascar" },
                { "@type": "Place", name: "Worldwide" },
              ],
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: "Flavien",
        jobTitle: translate(language, "Founder", "Fondateur", "Mpanorina"),
        worksFor: { "@id": STUDIO_ID },
        email: "flavien@glo.mg",
        nationality: { "@type": "Country", name: "Madagascar" },
        knowsLanguage: ["French", "English", "Malagasy"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Glo",
        inLanguage: languages.slice(),
        publisher: { "@id": STUDIO_ID },
        workTranslation: languages
          .filter((lang) => lang !== language)
          .map((lang) => ({ "@type": "WebPage", "@id": localeUrls[lang], inLanguage: lang })),
      },
    ],
  };
}

export function SiteSchema({ language }: { language: Language }) {
  return <Jsonld data={siteGraph(language)} />;
}

export function FaqSchema({ items }: { items: ReadonlyArray<{ question: string; answer: string }> }) {
  if (items.length === 0) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return <Jsonld data={data} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: ReadonlyArray<{ name: string; url: string }>;
}) {
  if (items.length === 0) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, url }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  };
  return <Jsonld data={data} />;
}
