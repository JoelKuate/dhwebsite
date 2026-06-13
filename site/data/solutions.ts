import type { Solution } from "./types";

export const solutions: Solution[] = [
  {
    slug: "jurisis",
    nom: "Jurisis",
    accroche: "L'IA qui répond aux questions juridiques.",
    description:
      "Jurisis est l'assistant IA des professionnels du droit : posez une question juridique, obtenez une réponse claire et sourcée en quelques secondes. Conçu avec des juristes, pour des juristes.",
    fonctionnalites: [
      {
        titre: "Réponses sourcées",
        texte: "Chaque réponse cite ses sources pour une vérification immédiate.",
      },
      {
        titre: "Langage naturel",
        texte: "Posez vos questions comme à un confrère, sans syntaxe particulière.",
      },
      { titre: "Confidentialité", texte: "Vos questions et documents restent confidentiels." },
      { titre: "Toujours à jour", texte: "Une base de connaissances maintenue en continu." },
    ],
    tarification: [
      { plan: "Découverte", prix: "Gratuit", inclus: ["10 questions/mois", "Réponses sourcées"] },
      {
        plan: "Professionnel",
        prix: "Sur devis",
        inclus: ["Questions illimitées", "Documents personnalisés", "Support prioritaire"],
      },
    ],
    cta: { label: "Demander une démo", href: "/contact" },
  },
  {
    slug: "indibot",
    nom: "Indibot",
    accroche: "10 000 prompts pour gagner en productivité.",
    description:
      "Indibot met à votre disposition une bibliothèque de 10 000 prompts professionnels, organisés par métier et par tâche, pour exploiter pleinement l'IA générative au quotidien — marketing, vente, RH, juridique, finance…",
    fonctionnalites: [
      {
        titre: "10 000 prompts",
        texte: "Une bibliothèque organisée par métier, tâche et niveau.",
      },
      {
        titre: "Prêts à l'emploi",
        texte: "Copiez, adaptez, utilisez — aucune expertise technique requise.",
      },
      {
        titre: "Multi-outils",
        texte: "Compatibles avec Claude, ChatGPT et les principaux assistants IA.",
      },
      { titre: "Mises à jour", texte: "De nouveaux prompts ajoutés chaque mois." },
    ],
    tarification: [
      {
        plan: "Accès complet",
        prix: "Sur devis",
        inclus: ["10 000 prompts", "Mises à jour mensuelles", "Guide de prise en main"],
      },
    ],
    cta: { label: "Découvrir Indibot", href: "/contact" },
  },
];
