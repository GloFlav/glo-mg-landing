import { translate, type Language } from "./languages";

export const brands = {
  guil: {
    name: "GUIL",
    domain: "guil.glo.mg",
    label: "Gestion de restaurant",
    headline: "Le service avance ensemble.",
    description: "De la commande à la clôture, GUIL réunit la salle, la cuisine et la caisse dans un seul outil pensé pour les restaurants malgaches.",
    image: "/brands/guil-kitchen.webp",
    imageAlt: "Un chef prépare les assiettes pendant le service",
    preview: "/brands/guil-order.webp",
    previewAlt: "Aperçu de la prise de commande avec GUIL",
    features: [
      ["En salle", "Saisir une commande sur tablette ou téléphone et la transmettre en cuisine."],
      ["À la caisse", "Suivre les encaissements, les paiements mobiles et les clôtures."],
      ["En livraison", "Suivre les commandes à emporter et les remises d’espèces."],
    ],
    questions: [
      ["À qui s’adresse GUIL ?", "Aux restaurants qui veulent relier la salle, la cuisine et la caisse sur un outil commun."],
      ["Peut-on l’utiliser sur un téléphone ?", "Oui. L’interface est conçue pour les téléphones et les tablettes utilisés pendant le service."],
      ["Comment voir le produit ?", "Le bouton Aperçu montre la prise de commande. Pour essayer le parcours avec ton équipe, écris-nous."],
    ],
  },
  maoutou: {
    name: "Maoutou",
    domain: "maoutou.glo.mg",
    label: "Trajets et livraison à Madagascar",
    headline: "La ville à portée de trajet.",
    description: "Maoutou rapproche les personnes qui ont besoin d’un trajet ou d’une livraison et les chauffeurs qui connaissent le terrain.",
    image: "/brands/maoutou-tana.jpg",
    imageAlt: "Vue d’Antananarivo, Madagascar",
    preview: "/brands/maoutou-app.png",
    previewAlt: "Aperçu de l’application Maoutou sur un téléphone",
    features: [
      ["Se déplacer", "Indiquer le départ et la destination pour préparer une demande de trajet."],
      ["Faire livrer", "Préciser le lieu de collecte et de remise d’un envoi."],
      ["Devenir partenaire", "Prendre contact pour discuter des besoins des chauffeurs ou de la gestion d’une flotte."],
    ],
    questions: [
      ["Que propose Maoutou ?", "Le projet réunit trajets avec chauffeur et livraison à Madagascar."],
      ["Puis-je réserver depuis cet aperçu ?", "Cette page présente le projet. Écris-nous pour connaître les modalités et la disponibilité du service."],
      ["Puis-je me présenter comme chauffeur partenaire ?", "Oui, utilise le bouton de contact et précise ta zone d’activité et le type de service que tu proposes."],
    ],
  },
  aia: {
    name: "AIA",
    domain: "aia.glo.mg",
    label: "Services de proximité",
    headline: "Les bonnes personnes, tout près.",
    description: "AIA est un projet pour mettre en relation les personnes qui cherchent une aide au quotidien et les professionnels proches de chez elles.",
    image: "/brands/aia-neighborhood.jpg",
    imageAlt: "Deux personnes discutent dans un quartier d’Antananarivo",
    features: [
      ["Décrire son besoin", "Préciser le service recherché et le quartier concerné."],
      ["Trouver des services proches", "Découvrir les types de prestations envisagées pour la première version."],
      ["Proposer son aide", "Se présenter et indiquer sa zone d’intervention."],
    ],
    questions: [
      ["AIA est-il déjà ouvert ?", "Le service est en préparation. Cette page en présente le principe et permet de prendre contact."],
      ["Quels services seront proposés ?", "Les catégories seront précisées avec les premiers participants. Tu peux déjà nous dire quel service tu aimerais trouver ou proposer."],
      ["Comment participer au lancement ?", "Contacte-nous en indiquant ta ville ou ton quartier et le type de service qui t’intéresse."],
    ],
  },
  gasymind: {
    name: "Gasy Mind",
    domain: "gasymind.glo.mg",
    label: "Gestion RH et IA",
    headline: "Le quotidien RH, mieux organisé.",
    description: "Gasy Mind est une plateforme de gestion RH conçue pour rassembler les outils et les informations des équipes, avec des modules assistés par IA.",
    image: "/projects/gasy-mind.png",
    imageAlt: "Logo de Gasy Mind",
    features: [
      ["Gérer les accès", "Séparer les espaces des organisations et organiser l’accès aux informations."],
      ["Retrouver l’essentiel", "Regrouper les informations utiles au quotidien de l’équipe RH."],
      ["Découvrir les modules IA", "Échanger autour d’un usage concret avant de choisir les modules à tester."],
    ],
    questions: [
      ["À qui s’adresse Gasy Mind ?", "Aux équipes RH et aux organisations qui veulent structurer leurs informations et leurs outils de suivi."],
      ["Qu’est-ce qu’un espace par organisation ?", "Chaque organisation peut travailler dans un espace distinct, avec ses propres accès."],
      ["Comment demander une démo ?", "Écris-nous en indiquant le nombre de personnes concernées et le premier usage RH que tu souhaites tester."],
    ],
  },
} as const;

export type BrandKey = keyof typeof brands;

export function brandDirectory(language: Language) {
  const t = translate.bind(null, language);
  return [
    { key: "guil", name: brands.guil.name, href: `https://${brands.guil.domain}/`, label: t("Restaurant management", "Gestion de restaurant", "Fitantanana trano fisakafoanana") },
    { key: "maoutou", name: brands.maoutou.name, href: `https://${brands.maoutou.domain}/`, label: t("Rides and delivery", "Trajets et livraison", "Fitaterana sy fanaterana") },
    { key: "aia", name: brands.aia.name, href: `https://${brands.aia.domain}/`, label: t("Local services", "Services de proximité", "Tolotra eny akaiky") },
    { key: "gasymind", name: brands.gasymind.name, href: `https://${brands.gasymind.domain}/`, label: t("HR and AI", "Gestion RH et IA", "Fitantanana mpiasa sy AI") },
    { key: "flavien", name: "Flavien", href: "https://flavien.glo.mg/", label: "Portfolio" },
  ];
}
