import type { Scene } from "@/components/visuals/SceneIllustration";

export interface Produit {
  slug: string;
  nom: string;
  categorie: string;
  accroche: string;
  probleme: string;
  solution: string;
  fonctionnalites: { titre: string; texte: string }[];
  pour: string[];
  cta: { label: string; href: string };
  scene: Scene;
}

export const produits: Produit[] = [
  {
    slug: "formia",
    nom: "FormIA",
    categorie: "Copilote des formateurs",
    accroche: "Le copilote IA des formateurs.",
    probleme:
      "Concevoir un programme de formation certifiant prend du temps : objectifs, séquences, supports, évaluations. Un travail répétitif qui mobilise les meilleurs formateurs sur de la production plutôt que sur la pédagogie.",
    solution:
      "FormIA génère des programmes de formation structurés et conformes, à partir de vos objectifs et de votre public. Le formateur garde la main : il pilote, ajuste, valide. La machine produit, l'humain décide.",
    fonctionnalites: [
      { titre: "Programmes structurés", texte: "Objectifs, séquences, durées et évaluations générés en cohérence." },
      { titre: "Conformité", texte: "Trame compatible avec les exigences des parcours certifiants." },
      { titre: "Personnalisation", texte: "Adapté à votre public, votre secteur et votre durée." },
      { titre: "Gain de temps", texte: "Des heures de préparation économisées par session." },
    ],
    pour: ["Organismes de formation", "Formateurs indépendants", "Services RH et L&D"],
    cta: { label: "Demander une démo", href: "/contact" },
    scene: "learn",
  },
  {
    slug: "jurisis",
    nom: "Jurisis",
    categorie: "LegalTech",
    accroche: "L'assistant juridique IA, avec workflows agentiques.",
    probleme:
      "La recherche et la production documentaire juridiques restent chronophages, alors que les délais et les coûts se resserrent. Les outils génériques ne citent pas leurs sources — rédhibitoire pour un usage professionnel.",
    solution:
      "Jurisis répond aux questions juridiques avec des réponses sourcées, et automatise les tâches répétitives via des workflows agentiques. Conçu avec des juristes, pensé pour la confidentialité.",
    fonctionnalites: [
      { titre: "Réponses sourcées", texte: "Chaque réponse cite ses sources pour une vérification immédiate." },
      { titre: "Workflows agentiques", texte: "Automatisation des tâches documentaires répétitives." },
      { titre: "Langage naturel", texte: "On interroge Jurisis comme on parlerait à un confrère." },
      { titre: "Confidentialité", texte: "Architecture pensée pour la sensibilité des données juridiques." },
    ],
    pour: ["Cabinets d'avocats et études", "Directions juridiques", "Professions réglementées"],
    cta: { label: "Demander une démo", href: "/contact" },
    scene: "scale",
  },
  {
    slug: "indibot",
    nom: "Indibot",
    categorie: "Assistant des indépendants",
    accroche: "L'assistant des indépendants.",
    probleme:
      "Les indépendants et très petites structures portent seuls le commercial, l'administratif et le marketing. Ils n'ont ni le temps ni l'équipe pour exploiter l'IA, alors qu'ils en bénéficieraient le plus.",
    solution:
      "Indibot met l'IA à portée des indépendants : une bibliothèque de prompts professionnels organisés par métier et par tâche, et un assistant pour les usages du quotidien. Prêt à l'emploi, sans expertise technique.",
    fonctionnalites: [
      { titre: "Prompts par métier", texte: "Une bibliothèque organisée par métier, tâche et niveau." },
      { titre: "Prêt à l'emploi", texte: "Copier, adapter, utiliser — aucune compétence technique requise." },
      { titre: "Multi-outils", texte: "Compatible avec Claude, ChatGPT et les principaux assistants." },
      { titre: "Mises à jour", texte: "De nouveaux contenus ajoutés régulièrement." },
    ],
    pour: ["Indépendants et freelances", "Très petites entreprises", "Créateurs et artisans"],
    cta: { label: "Découvrir Indibot", href: "/contact" },
    scene: "spark",
  },
  {
    slug: "ia4africa",
    nom: "ia4africa.org",
    categorie: "Plateforme & ouvrage de référence",
    accroche: "La référence sur l'IA en Afrique.",
    probleme:
      "L'IA en Afrique manque de repères francophones fiables : où en est le continent, quels usages, quelle souveraineté des données, quelles compétences à former. Le débat est dominé par des sources non francophones.",
    solution:
      "ia4africa.org est une plateforme et un ouvrage de référence sur l'intelligence artificielle en Afrique francophone : analyses, cas d'usage, et accompagnement des institutions vers la maîtrise de leurs données et de leur infrastructure.",
    fonctionnalites: [
      { titre: "Analyses de référence", texte: "Un regard francophone sur l'IA et la souveraineté en Afrique." },
      { titre: "Cas d'usage", texte: "Des exemples concrets, secteur par secteur." },
      { titre: "Transfert de compétences", texte: "Formation et accompagnement des institutions africaines." },
      { titre: "Souveraineté des données", texte: "Vers la maîtrise de l'infrastructure et des données." },
    ],
    pour: ["Institutions africaines", "Entreprises panafricaines", "Acteurs de la formation"],
    cta: { label: "En savoir plus", href: "/contact" },
    scene: "book",
  },
];
