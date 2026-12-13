import { localize, translate, type Language } from "@/app/languages";
import { servicesFor } from "@/app/services";
import { SITE_URL } from "@/app/site-links";

export default function StudioStructuredData({ language }: { language: Language }) {
  const url = new URL(localize("/", language), SITE_URL).href;
  const organizationId = `${SITE_URL}/#studio`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: "Glo",
        url: SITE_URL,
        logo: `${SITE_URL}/glo-g-icon.svg`,
        email: "flavien@glo.mg",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antananarivo",
          addressCountry: "MG",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: translate(language, "Services", "Services", "Tolotra"),
          itemListElement: servicesFor(language).map(({ name, description }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, description, provider: { "@id": organizationId } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: "Glo",
        inLanguage: language,
        publisher: { "@id": organizationId },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
