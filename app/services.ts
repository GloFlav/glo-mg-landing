import { translate, type Language } from "./languages";

export function servicesFor(language: Language) {
  const t = translate.bind(null, language);

  return [
    {
      name: t("Digital animation", "Animation numérique", "Sarimiaina nomerika"),
      description: t(
        "Motion design and animated visuals for websites, presentations and campaigns, with AI-assisted production where useful.",
        "Motion design et visuels animés pour sites, présentations et campagnes, avec l’appui de l’IA quand le projet s’y prête.",
        "Famolavolana sary mihetsika ho an’ny tranonkala, famelabelarana ary fanentanana, ampian’ny AI rehefa ilaina.",
      ),
    },
    {
      name: t("AI agents", "Agents IA", "Agent AI"),
      description: t(
        "Build assistants that search your documentation, answer common questions or prepare actions for your team to review.",
        "Créer des assistants capables de chercher dans votre documentation, de répondre aux questions courantes ou de préparer des actions à valider.",
        "Mamorona mpanampy afaka mikaroka ao amin’ny antontan-taratasinareo, mamaly fanontaniana mahazatra na manomana asa hohamarinin’ny ekipa.",
      ),
    },
    {
      name: t("Workflow automation", "Automatisation", "Fanaovana asa ho mandeha ho azy"),
      description: t(
        "Connect the tools you already use and automate repetitive work such as routing requests, syncing records and preparing reports.",
        "Relier vos outils et automatiser les tâches répétitives, comme l’orientation des demandes, la mise à jour des données ou la préparation de rapports.",
        "Mampifandray ireo fitaovana ampiasainareo sy manao asa miverimberina ho mandeha ho azy, toy ny fizarana fangatahana sy ny fanavaozana angona.",
      ),
    },
    {
      name: t("Team training", "Formation", "Fiofanana"),
      description: t(
        "Run practical sessions on AI and automation using examples from your team’s daily work.",
        "Animer des ateliers pratiques sur l’IA et l’automatisation à partir de situations que vos équipes rencontrent au quotidien.",
        "Manao fiofanana momba ny AI sy ny fanaovana asa ho mandeha ho azy, miainga amin’ny asa ataon’ny ekipanareo isan’andro.",
      ),
    },
    {
      name: t("Web development", "Création web", "Fanamboarana tranonkala"),
      description: t(
        "Design and develop responsive websites, web applications and back offices that your team can keep improving.",
        "Concevoir des sites adaptatifs, des applications web et des outils de gestion que votre équipe peut faire évoluer.",
        "Mamolavola tranonkala mifanaraka amin’ny efijery samihafa, rindranasa an-tranonkala ary fitaovana fitantanana azon’ny ekipanareo ampivoarina.",
      ),
    },
  ];
}
