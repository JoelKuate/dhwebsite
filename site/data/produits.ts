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
    accroche: "Le copilote IA qui accelere la conception de formations.",
    probleme:
      "Concevoir un programme de formation certifiant prend du temps : objectifs, sequences, supports, evaluations et adaptation au public.",
    solution:
      "FormIA genere des programmes structures a partir de vos objectifs. Le formateur garde la main : il pilote, ajuste et valide.",
    fonctionnalites: [
      { titre: "Programmes structures", texte: "Objectifs, sequences, durees et evaluations generes en coherence." },
      { titre: "Conformite", texte: "Trame compatible avec les exigences des parcours certifiants." },
      { titre: "Personnalisation", texte: "Adaptation au public, au secteur, au niveau et a la duree." },
      { titre: "Gain de temps", texte: "Des heures de preparation economisees par session." },
    ],
    pour: ["Organismes de formation", "Formateurs independants", "Services RH et L&D"],
    cta: { label: "Demander une demo", href: "/contact" },
    scene: "learn",
  },
  {
    slug: "jurisis",
    nom: "Jurisis",
    categorie: "LegalTech",
    accroche: "L'assistant juridique IA avec reponses sourcees et workflows agentiques.",
    probleme:
      "La recherche et la production documentaire juridiques restent chronophages, alors que les outils generiques manquent de sources et de garanties.",
    solution:
      "Jurisis repond aux questions juridiques avec des reponses sourcees et automatise les taches repetitives via des workflows agentiques.",
    fonctionnalites: [
      { titre: "Reponses sourcees", texte: "Chaque reponse cite ses sources pour une verification immediate." },
      { titre: "Workflows agentiques", texte: "Automatisation des taches documentaires repetitives." },
      { titre: "Langage naturel", texte: "On interroge Jurisis comme un collaborateur juridique." },
      { titre: "Confidentialite", texte: "Architecture pensee pour la sensibilite des donnees juridiques." },
    ],
    pour: ["Cabinets d'avocats et etudes", "Directions juridiques", "Professions reglementees"],
    cta: { label: "Demander une demo", href: "/contact" },
    scene: "scale",
  },
  {
    slug: "indibot",
    nom: "Indibot",
    categorie: "Assistant des independants",
    accroche: "L'assistant IA qui rend la productivite accessible aux independants.",
    probleme:
      "Les independants portent seuls le commercial, l'administratif et le marketing. Ils manquent de temps pour exploiter l'IA efficacement.",
    solution:
      "Indibot propose une bibliotheque de prompts professionnels organises par metier et par tache, prets a l'emploi.",
    fonctionnalites: [
      { titre: "Prompts par metier", texte: "Bibliotheque organisee par metier, tache et niveau." },
      { titre: "Pret a l'emploi", texte: "Copier, adapter, utiliser sans competence technique." },
      { titre: "Multi-outils", texte: "Compatible avec Claude, ChatGPT et les principaux assistants." },
      { titre: "Mises a jour", texte: "De nouveaux contenus ajoutes regulierement." },
    ],
    pour: ["Independants et freelances", "Tres petites entreprises", "Createurs et artisans"],
    cta: { label: "Decouvrir Indibot", href: "/contact" },
    scene: "spark",
  },
  {
    slug: "ia4africa",
    nom: "ia4africa.org",
    categorie: "Plateforme & ouvrage de reference",
    accroche: "La reference sur l'IA, les usages et la souverainete numerique en Afrique.",
    probleme:
      "L'IA en Afrique manque de reperes pratiques et fiables : usages, souverainete, donnees, competences, infrastructures et conditions reelles de deploiement.",
    solution:
      "ia4africa.org rassemble analyses, cas d'usage et ressources pour accompagner les institutions et entreprises africaines.",
    fonctionnalites: [
      { titre: "Analyses de reference", texte: "Un regard operationnel sur l'IA, les usages et la souverainete en Afrique." },
      { titre: "Cas d'usage", texte: "Exemples concrets, secteur par secteur." },
      { titre: "Transfert de competences", texte: "Formation et accompagnement des institutions." },
      { titre: "Souverainete des donnees", texte: "Vers la maitrise des infrastructures et des donnees." },
    ],
    pour: ["Institutions africaines", "Entreprises panafricaines", "Acteurs de la formation"],
    cta: { label: "En savoir plus", href: "/contact" },
    scene: "book",
  },
];
