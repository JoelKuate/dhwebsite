import type { Service, ServiceCategorie } from "./types";

export const categories: ServiceCategorie[] = [
  {
    slug: "expertise",
    titre: "Expertise",
    description: "Sept domaines de conseil et de réalisation, du diagnostic au déploiement.",
  },
  {
    slug: "documents-outils",
    titre: "Documents & Outils",
    description:
      "Guides pratiques, livres blancs et outils prêts à l'emploi pour avancer en autonomie.",
  },
  {
    slug: "developpement-de-marches",
    titre: "Développement de marchés",
    description: "Accompagnement e-commerce, mise en réseau et stratégie go-to-market digitale.",
  },
  {
    slug: "donnees-analyse",
    titre: "Données & Analyse",
    description: "Audits, benchmarks et veille technologique pour décider sur des faits.",
  },
  {
    slug: "formations",
    titre: "Formations",
    description: "Academy, sessions d'info et réseaux d'apprentissage pour monter en compétence.",
  },
  {
    slug: "avantages",
    titre: "Avantages",
    description: "Smart Deals : des conditions préférentielles chez nos partenaires technologiques.",
  },
];

export const services: Service[] = [
  {
    slug: "intelligence-artificielle",
    categorie: "expertise",
    titre: "Intelligence Artificielle",
    accroche: "Des solutions IA personnalisées qui augmentent votre productivité.",
    description:
      "Nous concevons et déployons des solutions d'intelligence artificielle adaptées à votre métier : assistants conversationnels, automatisation de processus, analyse de documents, génération de contenu. De l'idée au déploiement, avec gouvernance et formation des équipes.",
    benefices: [
      {
        titre: "Productivité mesurable",
        texte: "Automatisez les tâches répétitives et libérez du temps pour la valeur ajoutée.",
      },
      {
        titre: "Sur mesure",
        texte: "Chaque solution est conçue pour vos données, vos processus et vos contraintes.",
      },
      {
        titre: "Adoption garantie",
        texte: "Formation et accompagnement des équipes inclus dans chaque déploiement.",
      },
    ],
    etapes: [
      {
        titre: "Diagnostic",
        texte: "Cartographie de vos processus et identification des cas d'usage à fort impact.",
      },
      {
        titre: "Prototype",
        texte: "Démonstration concrète sur vos données réelles en quelques semaines.",
      },
      {
        titre: "Déploiement",
        texte: "Mise en production, intégration à vos outils et formation des utilisateurs.",
      },
    ],
    faq: [
      {
        question: "Faut-il des données parfaites pour commencer ?",
        reponse:
          "Non. Le diagnostic identifie précisément ce qui est exploitable aujourd'hui et ce qui doit être structuré.",
      },
      {
        question: "Quels modèles utilisez-vous ?",
        reponse:
          "Les meilleurs modèles du marché (Claude, GPT…) choisis selon votre cas d'usage, vos coûts et vos exigences de confidentialité.",
      },
    ],
  },
  {
    slug: "digitalisation-ux",
    categorie: "expertise",
    titre: "Digitalisation & UX",
    accroche: "Transformer chaque interaction en expérience mémorable.",
    description:
      "Analyse approfondie de vos interfaces et parcours utilisateurs, refonte UX/UI, conception de produits digitaux. Nous transformons vos points de contact numériques en avantages compétitifs.",
    benefices: [
      {
        titre: "Conversion en hausse",
        texte: "Des parcours fluides qui transforment les visiteurs en clients.",
      },
      {
        titre: "Décisions fondées",
        texte: "Chaque recommandation s'appuie sur l'analyse de données d'usage réelles.",
      },
      {
        titre: "Image renforcée",
        texte: "Une interface soignée est votre première preuve de sérieux.",
      },
    ],
    etapes: [
      {
        titre: "Audit UX",
        texte: "Analyse heuristique, parcours critiques et points de friction.",
      },
      { titre: "Conception", texte: "Maquettes et prototypes validés avec vos utilisateurs." },
      {
        titre: "Mise en œuvre",
        texte: "Développement ou accompagnement de vos équipes jusqu'à la mise en ligne.",
      },
    ],
    faq: [
      {
        question: "Travaillez-vous sur l'existant ?",
        reponse:
          "Oui — l'audit UX d'une interface existante est souvent le meilleur point de départ.",
      },
    ],
  },
  {
    slug: "software-developpement",
    categorie: "expertise",
    titre: "Software & Développement",
    accroche: "Sites, e-commerce et applications web sur mesure.",
    description:
      "Création et refonte de sites web, boutiques e-commerce, applications web et mobiles personnalisées. Des technologies modernes, un code maintenable, des performances au rendez-vous.",
    benefices: [
      {
        titre: "Technologies modernes",
        texte: "Next.js, React et les standards actuels du web pour des sites rapides et durables.",
      },
      {
        titre: "SEO natif",
        texte: "Performance et référencement intégrés dès la conception.",
      },
      { titre: "Évolutif", texte: "Une base de code propre qui grandit avec votre activité." },
    ],
    etapes: [
      { titre: "Cadrage", texte: "Objectifs, contenus, arborescence et maquettes." },
      { titre: "Développement", texte: "Itérations courtes avec démonstrations régulières." },
      { titre: "Lancement", texte: "Mise en ligne, formation à l'administration et suivi." },
    ],
    faq: [
      {
        question: "Proposez-vous la maintenance ?",
        reponse: "Oui, des forfaits de maintenance et d'évolution adaptés à chaque projet.",
      },
    ],
  },
  {
    slug: "cybersecurite-service",
    categorie: "expertise",
    titre: "Cybersécurité",
    accroche: "Protéger vos données, vos clients et votre réputation.",
    description:
      "Audits de sécurité, durcissement d'infrastructures, sensibilisation des équipes et plans de réponse aux incidents. Une approche pragmatique, proportionnée à vos enjeux réels.",
    benefices: [
      {
        titre: "Risques maîtrisés",
        texte:
          "Identification et priorisation des vulnérabilités réelles de votre organisation.",
      },
      {
        titre: "Équipes sensibilisées",
        texte: "Le facteur humain est la première ligne de défense : nous le formons.",
      },
      {
        titre: "Conformité",
        texte: "Accompagnement vers les bonnes pratiques et exigences réglementaires.",
      },
    ],
    etapes: [
      { titre: "Audit", texte: "Revue de code, d'infrastructure et de pratiques." },
      {
        titre: "Plan d'action",
        texte: "Priorisation des corrections selon l'impact et l'effort.",
      },
      {
        titre: "Accompagnement",
        texte: "Mise en œuvre des protections et suivi dans la durée.",
      },
    ],
    faq: [
      {
        question: "Est-ce réservé aux grandes entreprises ?",
        reponse:
          "Non — les PME et associations sont les premières cibles des attaques, et nos offres leur sont adaptées.",
      },
    ],
  },
  {
    slug: "legaltech",
    categorie: "expertise",
    titre: "LegalTech",
    accroche: "La technologie au service des professionnels du droit.",
    description:
      "Forts du développement de Jurisis, notre IA juridique, nous accompagnons cabinets et directions juridiques dans leur digitalisation : automatisation documentaire, recherche augmentée, outils métiers.",
    benefices: [
      {
        titre: "Expertise éprouvée",
        texte: "Jurisis, notre solution propriétaire, répond déjà aux questions juridiques par IA.",
      },
      {
        titre: "Gain de temps",
        texte: "Automatisez la recherche et la production documentaire répétitive.",
      },
      {
        titre: "Confidentialité",
        texte: "Des architectures pensées pour la sensibilité des données juridiques.",
      },
    ],
    etapes: [
      { titre: "Découverte", texte: "Analyse de vos flux documentaires et de recherche." },
      {
        titre: "Pilote",
        texte: "Déploiement de Jurisis ou d'un outil sur mesure sur un périmètre test.",
      },
      { titre: "Généralisation", texte: "Extension à l'ensemble du cabinet avec formation." },
    ],
    faq: [
      {
        question: "Jurisis remplace-t-il le juriste ?",
        reponse: "Non — il accélère la recherche et la préparation ; la décision reste humaine.",
      },
    ],
  },
  {
    slug: "hardware-connectivite",
    categorie: "expertise",
    titre: "Hardware & Connectivité",
    accroche: "Starlink et équipements : vos équipes connectées partout.",
    description:
      "Fourniture et installation de connexions Starlink et d'équipements réseau pour garantir une connectivité fiable, y compris dans les zones mal desservies. Étude, installation et support.",
    benefices: [
      {
        titre: "Partout",
        texte:
          "La connectivité satellite affranchit vos sites des limites de l'infrastructure locale.",
      },
      {
        titre: "Clé en main",
        texte: "Étude, matériel, installation et configuration par nos équipes.",
      },
      { titre: "Support", texte: "Assistance et maintenance pour une disponibilité maximale." },
    ],
    etapes: [
      { titre: "Étude", texte: "Analyse du site, des besoins en débit et des contraintes." },
      { titre: "Installation", texte: "Pose, configuration et tests de performance." },
      { titre: "Suivi", texte: "Supervision et intervention en cas d'incident." },
    ],
    faq: [
      {
        question: "Quel délai d'installation ?",
        reponse: "En moyenne 48h après réception du matériel.",
      },
    ],
  },
  {
    slug: "documents-outils-service",
    categorie: "documents-outils",
    titre: "Guides, livres blancs & templates",
    accroche: "Des ressources concrètes pour avancer en autonomie.",
    description:
      "Bibliothèque de guides pratiques, livres blancs et modèles prêts à l'emploi : checklist de refonte de site, guide d'adoption de l'IA, modèles de cahier des charges. Sans oublier Indibot et ses 10 000 prompts.",
    benefices: [
      {
        titre: "Opérationnel",
        texte: "Des documents conçus pour être utilisés, pas seulement lus.",
      },
      { titre: "À jour", texte: "Mis à jour au rythme des évolutions technologiques." },
      {
        titre: "Gratuit ou accessible",
        texte: "Une large part des ressources est en accès libre.",
      },
    ],
    etapes: [
      { titre: "Parcourir", texte: "Trouvez la ressource adaptée à votre étape." },
      { titre: "Appliquer", texte: "Suivez les checklists et modèles pas à pas." },
      { titre: "Approfondir", texte: "Prolongez avec une formation ou un accompagnement." },
    ],
    faq: [],
  },
  {
    slug: "developpement-marches",
    categorie: "developpement-de-marches",
    titre: "Accompagnement e-commerce & go-to-market",
    accroche: "Vendre en ligne et conquérir de nouveaux marchés.",
    description:
      "De la création de votre boutique à la stratégie d'acquisition : nous accompagnons commerçants et marques dans leur développement digital — e-commerce, marketplaces, campagnes et mise en réseau avec nos partenaires.",
    benefices: [
      {
        titre: "De bout en bout",
        texte: "Boutique, paiement, logistique, acquisition : une vision complète.",
      },
      {
        titre: "Réseau",
        texte: "Accédez à notre écosystème de partenaires technologiques et commerciaux.",
      },
      {
        titre: "Pragmatique",
        texte: "Des plans d'action dimensionnés à vos moyens réels.",
      },
    ],
    etapes: [
      { titre: "Stratégie", texte: "Positionnement, canaux et objectifs chiffrés." },
      {
        titre: "Lancement",
        texte: "Mise en place de la boutique et des premiers leviers d'acquisition.",
      },
      {
        titre: "Croissance",
        texte: "Optimisation continue : conversion, panier moyen, fidélisation.",
      },
    ],
    faq: [],
  },
  {
    slug: "data-analyse",
    categorie: "donnees-analyse",
    titre: "Audits, benchmarks & veille",
    accroche: "Décider sur des faits, pas des intuitions.",
    description:
      "Audit de code, audit UX, audit de sécurité, benchmarks concurrentiels et veille technologique : nous produisons les analyses qui éclairent vos décisions d'investissement numérique.",
    benefices: [
      {
        titre: "Indépendant",
        texte:
          "Des constats objectifs, sans intérêt à vous vendre une solution particulière.",
      },
      {
        titre: "Actionnable",
        texte: "Chaque audit débouche sur un plan d'action priorisé.",
      },
      { titre: "Comparé", texte: "Vos performances situées par rapport à votre marché." },
    ],
    etapes: [
      {
        titre: "Collecte",
        texte: "Accès au code, aux outils analytics et entretiens avec les équipes.",
      },
      { titre: "Analyse", texte: "Revue systématique selon nos grilles d'évaluation." },
      {
        titre: "Restitution",
        texte: "Rapport clair, sans jargon, avec plan d'action priorisé.",
      },
    ],
    faq: [],
  },
  {
    slug: "formation-ia",
    categorie: "formations",
    titre: "Academy & formations IA",
    accroche: "Maîtriser l'IA générative et la productivité numérique.",
    description:
      "Trois programmes : initiation à l'IA générative pour dirigeants, ateliers pratiques pour les équipes (prompting, automatisation), et réseaux d'apprentissage entre pairs. Sessions d'info gratuites chaque mois.",
    benefices: [
      {
        titre: "Pratique",
        texte: "Chaque session travaille sur vos cas réels, pas des exemples théoriques.",
      },
      {
        titre: "Progressif",
        texte: "De la découverte à l'autonomie complète, à votre rythme.",
      },
      {
        titre: "Entre pairs",
        texte:
          "Les réseaux d'apprentissage croisent les expériences de plusieurs organisations.",
      },
    ],
    etapes: [
      {
        titre: "Session d'info",
        texte: "Découvrez gratuitement le programme et posez vos questions.",
      },
      { titre: "Formation", texte: "Ateliers pratiques en présentiel ou à distance." },
      {
        titre: "Suivi",
        texte: "Accès au réseau d'apprentissage et aux ressources de l'Academy.",
      },
    ],
    faq: [
      {
        question: "Faut-il des prérequis techniques ?",
        reponse:
          "Aucun pour l'initiation. Les ateliers avancés supposent une pratique régulière des outils bureautiques.",
      },
    ],
  },
  {
    slug: "avantages-partenaires",
    categorie: "avantages",
    titre: "Smart Deals partenaires",
    accroche: "Des conditions préférentielles chez nos partenaires.",
    description:
      "Nos clients bénéficient de réductions et d'offres négociées chez nos partenaires technologiques : Brevo (emailing et CRM), Monica (assistant IA), AIOSEO (référencement), TL;DV (comptes-rendus de réunion) et d'autres.",
    benefices: [
      {
        titre: "Économies directes",
        texte: "Des remises négociées sur les outils que vous utilisez déjà.",
      },
      {
        titre: "Sélection exigeante",
        texte: "Nous ne référençons que des outils éprouvés sur nos propres projets.",
      },
      {
        titre: "Mise en route incluse",
        texte: "Accompagnement à la prise en main de chaque outil partenaire.",
      },
    ],
    etapes: [
      { titre: "Choisir", texte: "Identifiez les outils utiles à votre activité." },
      { titre: "Activer", texte: "Nous activons l'offre préférentielle avec le partenaire." },
      { titre: "Adopter", texte: "Prise en main accompagnée par nos équipes." },
    ],
    faq: [],
  },
];
