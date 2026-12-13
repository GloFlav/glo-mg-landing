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

export function serviceQuestionsFor(language: Language) {
  const t = translate.bind(null, language);

  return [
    {
      question: t(
        "What is the difference between an AI agent and workflow automation?",
        "Quelle différence entre un agent IA et une automatisation ?",
        "Inona no maha samy hafa ny agent AI sy ny fanaovana asa ho mandeha ho azy?",
      ),
      answer: t(
        "An automation follows predefined steps, such as copying a request into a tracking tool. An AI agent interprets a request or information that can vary, then uses the tools it is given. A project can combine both, with a person reviewing decisions where needed.",
        "Une automatisation suit des étapes définies à l’avance, comme copier une demande dans un outil de suivi. Un agent IA interprète une demande ou des informations qui peuvent varier, puis utilise les outils qu’on lui donne. Les deux peuvent fonctionner ensemble, avec une validation humaine aux étapes qui l’exigent.",
        "Ny asa mandeha ho azy dia manaraka dingana efa voafaritra, toy ny fampidirana fangatahana ao amin’ny fitaovana fanaraha-maso. Ny agent AI kosa mandika ny fangatahana na ny vaovao miovaova, dia mampiasa ny fitaovana nomena azy. Afaka miara-miasa izy roa, ary afaka manamarina ny fanapahan-kevitra ny olona rehefa ilaina.",
      ),
    },
    {
      question: t(
        "What does a Glo training session cover?",
        "Que travaille-t-on pendant une formation Glo ?",
        "Inona no ianarana mandritra ny fiofanana miaraka amin’i Glo?",
      ),
      answer: t(
        "We start from a task your team already does, such as preparing a report or sorting incoming requests. Together, we build and test a repeatable workflow and identify what still needs human review.",
        "On part d’une tâche que votre équipe réalise déjà, comme préparer un rapport ou trier des demandes. Ensemble, on construit et on teste une méthode que vous pourrez réutiliser, puis on identifie les étapes qui doivent être vérifiées par une personne.",
        "Miainga amin’ny asa efa fanaon’ny ekipanareo izahay, toy ny fanomanana tatitra na fanasokajiana fangatahana. Miara-manamboatra sy mitsapa fomba azo averina ampiasaina isika, dia mamantatra izay dingana mila fanamarinan’olona.",
      ),
    },
    {
      question: t(
        "What should I send to discuss a first project?",
        "Quelles informations envoyer pour un premier projet ?",
        "Inona avy ny vaovao ilaina hiresahana tetikasa voalohany?",
      ),
      answer: t(
        "Tell us what you want to change, who will use it and which tools you use today. If you have an example or a target date, include it. This gives us a starting point for discussing the scope together.",
        "Dites-nous ce que vous voulez changer, qui utilisera le résultat et quels outils vous utilisez déjà. Si vous avez un exemple ou une date cible, joignez-les. On pourra partir de là pour définir ensemble le périmètre.",
        "Lazao aminay izay tianareo hovana, iza no hampiasa ny vokatra ary inona avy ny fitaovana efa ampiasainareo. Raha misy ohatra na daty kendrena dia ampidiro ao. Izany no iaingantsika hamaritra miaraka ny sahan’ny tetikasa.",
      ),
    },
    {
      question: t(
        "When does AI help with digital animation?",
        "Quand l’IA est-elle utile en animation numérique ?",
        "Rahoviana no ilaina ny AI amin’ny sarimiaina nomerika?",
      ),
      answer: t(
        "AI can help explore visual directions or create early drafts. We discuss which parts need art direction, manual work or review before deciding how to produce the final animation.",
        "L’IA peut aider à explorer plusieurs pistes visuelles ou à préparer une première version. On détermine ensuite ce qui demande une direction artistique, un travail manuel ou une validation avant la production finale.",
        "Afaka manampy amin’ny fitadiavana endrika samihafa na fanomanana santionany ny AI. Avy eo fantarina izay mila fitarihana ara-javakanto, asa tanana na fanamarinana alohan’ny famokarana farany.",
      ),
    },
    {
      question: t(
        "Can you work with the tools we already use?",
        "Peut-on garder les outils que l’on utilise déjà ?",
        "Azo tazonina ve ireo fitaovana efa ampiasainay?",
      ),
      answer: t(
        "We look at the tools you already use and what they can exchange before proposing an integration. Tell us which tools are essential and who can approve changes or grant access.",
        "On commence par vérifier ce que vos outils peuvent échanger avant de proposer une intégration. Indiquez-nous les outils indispensables et qui peut valider les changements ou ouvrir les accès.",
        "Jerenay aloha izay angona azon’ny fitaovanareo ifampizarana, vao atolotray ny fomba hampifandraisana azy. Lazao ireo fitaovana tena ilaina sy izay afaka manome fidirana na manamarina fanovana.",
      ),
    },
  ];
}
