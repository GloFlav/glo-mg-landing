import { translate, type Language } from "./languages";

export const brands = {
  guil: {
    name: "GUIL",
    domain: "guil.glo.mg",
    label: "Gestion de restaurant",
    mark: "/brands/guil-mark.svg",
    headline: "Le service avance ensemble.",
    description: "De la commande à la clôture, GUIL réunit la salle, la cuisine et la caisse dans un seul outil pensé pour les restaurants malgaches.",
    image: "/brands/guil-romazava.webp",
    imageAlt: "Un plat de romazava servi avec du riz à Madagascar",
    preview: "/brands/guil-order.webp",
    previewAlt: "Aperçu de la prise de commande avec GUIL",
    features: [
      ["En salle", "Saisir la commande à table et l’envoyer en cuisine. En cas de coupure, la commande part au retour du réseau."],
      ["À la caisse", "Suivre les encaissements et comparer à la clôture les espèces comptées au montant attendu."],
      ["En livraison", "Assigner un livreur et enregistrer les espèces qu’il remet à la caisse."],
      ["Menu QR", "Les clients scannent le code du restaurant pour voir les plats, les photos et les prix."],
    ],
    questions: [
      ["À qui s’adresse GUIL ?", "Aux restaurants qui veulent relier la salle, la cuisine et la caisse sur un outil commun."],
      ["Peut-on l’utiliser sur un téléphone ?", "Oui. L’interface est conçue pour les téléphones et les tablettes utilisés pendant le service."],
      ["Que se passe-t-il si la connexion coupe ?", "La commande est conservée sur l’appareil et transmise à la cuisine lorsque la connexion revient."],
      ["Comment participer au pilote ?", "GUIL cherche des restaurants pilotes à Madagascar. Écrivez-nous avec le nom du restaurant, sa ville et le nombre de personnes qui utiliseront l’outil."],
    ],
  },
  maoutou: {
    name: "Maoutou",
    domain: "maoutou.glo.mg",
    label: "Mobilité et services à Madagascar",
    mark: "/brands/maoutou-mark.svg",
    headline: "La ville à portée de trajet.",
    description: "Maoutou réunit les trajets, la livraison de colis, les services à domicile et la gestion de flotte. Le projet démarre à Antananarivo.",
    image: "/brands/maoutou-tana.jpg",
    imageAlt: "Vue d’Antananarivo, Madagascar",
    preview: "/brands/maoutou-app.png",
    previewAlt: "Aperçu de l’application Maoutou sur un téléphone",
    features: [
      ["Maoutou Ride", "Préparer un trajet en moto ou en bajaj en indiquant le départ et la destination."],
      ["Maoutou Express", "Préparer une livraison en précisant les lieux de collecte et de remise."],
      ["Maoutou Services", "Accéder à des services à domicile comme le ménage ou la plomberie, selon disponibilité."],
      ["Maoutou Pro", "Centraliser les besoins des entreprises et le suivi des véhicules d’une flotte."],
    ],
    questions: [
      ["Où le service est-il prévu en premier ?", "Le projet prévoit de commencer à Antananarivo, puis de s’étendre progressivement à d’autres villes."],
      ["Quels modes de paiement sont prévus ?", "L’application prévoit les espèces et les paiements mobiles avec MVola, Orange Money et Airtel Money."],
      ["À quoi sert le code de course ?", "Un code à quatre chiffres permet de confirmer la prise en charge avec le chauffeur dans le parcours prévu."],
      ["Puis-je réserver depuis cette page ?", "Cette page donne un aperçu des parcours. Pour connaître la disponibilité du service ou devenir partenaire, contactez-nous."],
    ],
  },
  aia: {
    name: "AIA",
    domain: "aia.glo.mg",
    label: "Services de proximité",
    headline: "Un artisan près de chez vous.",
    description: "AIA prépare un service de mise en relation entre particuliers et artisans locaux pour un dépannage ou des travaux à domicile.",
    image: "/brands/aia-artisan.jpg",
    imageAlt: "Un artisan travaille le métal dans son atelier à Ankazobe Ambohimanambola",
    features: [
      ["Expliquer le besoin", "Décrivez le dépannage ou les travaux à faire. Ajoutez le quartier et, si vous le connaissez, le délai souhaité."],
      ["Chercher près de chez soi", "Le service est conçu pour orienter la demande vers des artisans de la zone concernée."],
      ["Échanger avec un artisan", "L’objectif est de pouvoir préciser l’intervention et convenir de ses modalités directement avec le professionnel."],
    ],
    questions: [
      ["AIA est-il déjà ouvert ?", "Le service est en préparation. Vous pouvez déjà nous présenter votre besoin ou votre activité depuis cette page."],
      ["Quels types de demandes peut-on proposer ?", "Nous recueillons des besoins de dépannage et de travaux à domicile, par exemple en plomberie, électricité, serrurerie ou petits travaux."],
      ["Le formulaire me réserve-t-il une intervention ?", "Le formulaire prépare un e-mail à l’équipe AIA. Il sert à nous faire connaître votre besoin pendant la préparation du service."],
      ["Je suis artisan. Comment participer ?", "Écrivez-nous en précisant votre métier, les prestations que vous réalisez et les quartiers où vous intervenez."],
    ],
  },
  gasymind: {
    name: "Gasy Mind",
    domain: "gasymind.glo.mg",
    label: "Gestion RH et IA",
    headline: "Le quotidien RH, mieux organisé.",
    description: "Gasy Mind réunit cinq usages RH dans une plateforme : recherche documentaire, analyse, recrutement, conseil et actions web. La première version permet de découvrir ces parcours en démo.",
    image: "/projects/gasy-mind.png",
    imageAlt: "Logo de Gasy Mind",
    features: [
      ["Base documentaire", "Explorer la recherche de CV, de contrats et de fiches de poste en langage naturel."],
      ["Analyse RH", "Découvrir comment interroger des données RH à partir de tableaux."],
      ["Recrutement", "Visualiser les étapes d’un recrutement, du sourcing au suivi des candidatures."],
      ["Conseil et contrats", "Tester le parcours de question RH ou de préparation d’un document à relire."],
      ["Actions web", "Découvrir comment préparer le suivi d’une tâche web récurrente depuis la plateforme."],
    ],
    questions: [
      ["À qui s’adresse Gasy Mind ?", "Aux équipes RH et aux organisations qui veulent structurer leurs informations et leurs outils de suivi."],
      ["Qu’est-ce qu’un espace par organisation ?", "Chaque organisation peut travailler dans un espace distinct, avec ses propres accès."],
      ["Les cinq modules IA sont-ils déjà connectés ?", "La phase 0 présente les cinq parcours avec des données de démonstration. Le branchement au moteur IA est une étape suivante."],
      ["Comment demander une démo ?", "Écrivez-nous en indiquant la taille de votre équipe et le premier usage RH que vous souhaitez explorer."],
    ],
  },
} as const;

export type BrandKey = keyof typeof brands;

export function brandDirectory(language: Language) {
  const t = translate.bind(null, language);
  return [
    { key: "guil", name: brands.guil.name, href: "/guil/", domain: brands.guil.domain, label: t("Restaurant management", "Gestion de restaurant", "Fitantanana trano fisakafoanana"), image: brands.guil.image, imageAlt: brands.guil.imageAlt, badge: t("Pilot", "Pilote", "Andrana") },
    { key: "maoutou", name: brands.maoutou.name, href: "/maoutou/", domain: brands.maoutou.domain, label: t("Rides and delivery", "Trajets et livraison", "Fitaterana sy fanaterana"), image: brands.maoutou.image, imageAlt: brands.maoutou.imageAlt, badge: t("Soon", "Bientôt", "Tsy ho ela") },
    { key: "aia", name: brands.aia.name, href: "/aia/", domain: brands.aia.domain, label: t("Local services", "Services de proximité", "Tolotra eny akaiky"), image: brands.aia.image, imageAlt: brands.aia.imageAlt, badge: t("Soon", "Bientôt", "Tsy ho ela") },
    { key: "gasymind", name: brands.gasymind.name, href: "/gasymind/", domain: brands.gasymind.domain, label: t("HR and AI", "Gestion RH et IA", "Fitantanana mpiasa sy AI"), image: brands.gasymind.image, imageAlt: brands.gasymind.imageAlt, badge: t("Phase 0", "Phase 0", "Dingana 0") },
    { key: "flavien", name: "Flavien", href: "https://flavien.glo.mg/", domain: "flavien.glo.mg", label: "Portfolio", image: null, imageAlt: "", badge: t("Live", "En ligne", "An-tserasera") },
    { key: "pensily", name: "Pensily Animation", href: "/pensily-animation/", domain: "pensily-animation.glo.mg", label: t("Animation studio", "Studio d’animation", "Studio famoronana sarimiaina"), image: "/pensily/landscape-mobile.webp", imageAlt: "", badge: t("Film", "Film", "Sarimiaina") },
  ];
}
