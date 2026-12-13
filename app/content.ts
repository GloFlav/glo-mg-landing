import type { Language } from "./languages";

export const PROJECTS = [
  { name: "Gasy Mind", logo: "/projects/gasy-mind.png", tag: "SaaS · RH IA", year: "2026" },
  { name: "Lexia-IA", logo: "/projects/lexia.svg", tag: "SaaS · Juridique", year: "2025" },
  { name: "HelloSoins", logo: "/projects/hellosoins.svg", tag: "Marketplace · Santé", year: "2025" },
  { name: "APIQA", logo: "/projects/apiqa.svg", tag: "Web · Refonte", year: "2026" },
  { name: "uaceem.mg", logo: "/projects/uaceem.png", tag: "Web · Éducation", year: "2025" },
  { name: "mada-geo-data", tag: "Lib · Open-source", year: "2025" },
  { name: "resto.glo.mg", tag: "SaaS · Restauration", year: "2026" },
  { name: "drop.glo.mg", tag: "Tool · E-commerce", year: "2026" },
];

export const NEWS = [
  {
    date: "Dec 12, 2026",
    title: "Gasy Mind — RH platform shipped.",
    excerpt: "Phase 0 livrée : multi-tenant, 5 modules IA, infrastructure complète.",
  },
  {
    date: "Oct 02, 2026",
    title: "APIQA refonte — demo live.",
    excerpt: "Proposition externe à l'agence APIQA Antananarivo : glass morphism + GSAP.",
  },
  {
    date: "Jul 15, 2025",
    title: "Lexia-IA — SaaS juridique en production.",
    excerpt: "Suite d'outils IA pour avocats, notaires, experts-comptables.",
  },
];

const projectTags = {
  en: ["SaaS · HR and AI", "SaaS · Legal", "Marketplace · Health", "Web · Redesign", "Web · Education", "Library · Open source", "SaaS · Restaurants", "Tool · E-commerce"],
  mg: ["SaaS · Fitantanana mpiasa sy AI", "SaaS · Lalàna", "Sehatra · Fahasalamana", "Tranonkala · Fanavaozana", "Tranonkala · Fanabeazana", "Tranomboky kaody misokatra", "SaaS · Trano fisakafoanana", "Fitaovana · Varotra an-tserasera"],
};

export function projectsFor(language: Language) {
  return PROJECTS.map((project, index) => ({ ...project, tag: language === "fr" ? project.tag : projectTags[language][index] }));
}

export function audiencesFor(language: Language) {
  const copy = {
    en: [
      ["For startups", "Launch your first product.", "We design, build and deploy your first website, product or back office.", "Start a project"],
      ["For agencies", "Bring technical support to your team.", "We support your projects with technical direction, frontend and backend development, and web 3D.", "Become a partner"],
    ],
    fr: [
      ["Pour les startups", "Lancez votre premier produit.", "On conçoit, code et déploie votre première version, du site web au back-office.", "Démarrer un projet"],
      ["Pour les agences", "Renforcez votre équipe technique.", "On vient en renfort sur vos projets en direction technique, développement frontend et backend, et 3D web.", "Devenir partenaire"],
    ],
    mg: [
      ["Ho an’ny orinasa vao manomboka", "Alefaso ny vokatrao voalohany.", "Mamolavola, manamboatra ary mampiditra an-tserasera ny tranonkalanao na ny fitaovana fitantanana voalohany izahay.", "Manomboha tetikasa"],
      ["Ho an’ny masoivoho", "Hampio ny ekipanao ara-teknika.", "Manampy amin’ny fitarihana ara-teknika sy ny fanamboarana ny lafiny hita maso sy ny lafiny mpizara ary ny 3D amin’ny tranonkala izahay.", "Miaraha miasa aminay"],
    ],
  }[language];
  return copy.map(([label, title, description, cta], index) => ({ label, title, description, cta, path: index === 0 ? "/contact/" : "/partenaires/" }));
}

export function newsFor(language: Language) {
  const copy = {
    en: [
      ["Gasy Mind’s HR platform: phase 0 delivered.", "Phase 0 included multi-tenant support, five AI modules and the full infrastructure."],
      ["APIQA redesign demo goes live.", "An independent redesign proposal for APIQA in Antananarivo, with translucent interfaces and GSAP animation."],
      ["Lexia-IA legal SaaS goes live.", "A suite of AI tools for lawyers, notaries and accountants."],
    ],
    fr: [
      ["Plateforme RH Gasy Mind : livraison de la phase 0.", NEWS[0].excerpt],
      ["Refonte APIQA : la démo est en ligne.", NEWS[1].excerpt],
      ["Lexia-IA : le SaaS juridique est en production.", NEWS[2].excerpt],
    ],
    mg: [
      ["Vita ny dingana voalohany amin’ny sehatra fitantanana mpiasa Gasy Mind.", "Tafiditra tamin’ny dingana voalohany ny fanohanana fikambanana maro, fitaovana AI dimy ary ny rafitra teknika manontolo."],
      ["Azo jerena ny santionan’ny tranonkala APIQA.", "Tolo-kevitra fanavaozana ny tranonkalan’ny APIQA eto Antananarivo, miaraka amin’ny endrika mangarahara sy animation GSAP."],
      ["Efa miasa ny sehatra ara-dalàna Lexia-IA.", "Fitaovana AI ho an’ny mpisolovava, notera ary mpitana kaonty."],
    ],
  }[language];
  return copy.map(([title, excerpt], index) => {
    const date = ["2026-12-12", "2026-10-02", "2025-07-15"][index];
    return { title, excerpt, date: new Intl.DateTimeFormat(language, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date)) };
  });
}
