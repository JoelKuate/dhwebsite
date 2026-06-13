import type { Secteur } from "./types";

export const secteurs: Secteur[] = [
  {
    slug: "juridique",
    titre: "Juridique",
    enjeux:
      "Cabinets d'avocats et directions juridiques font face à une pression croissante sur les délais et les coûts, tandis que la recherche et la production documentaire restent chronophages. L'IA change la donne — à condition d'être déployée avec rigueur et confidentialité.",
    servicesPertinents: ["legaltech", "intelligence-artificielle", "cybersecurite-service"],
    etudeDeCas: {
      titre: "Jurisis : l'IA qui répond aux questions juridiques",
      texte:
        "Développée par Digital House, Jurisis permet aux professionnels du droit d'obtenir des réponses sourcées en quelques secondes, réduisant drastiquement le temps de recherche préliminaire.",
    },
    temoignage: {
      citation:
        "Jurisis nous fait gagner des heures de recherche chaque semaine, avec des réponses sourcées.",
      auteur: "Associé, cabinet d'avocats",
    },
  },
  {
    slug: "ecommerce-retail",
    titre: "E-commerce & Retail",
    enjeux:
      "Concurrence des marketplaces, coûts d'acquisition en hausse, attentes clients toujours plus élevées : le commerce a besoin d'expériences en ligne irréprochables et d'une exécution data-driven.",
    servicesPertinents: ["software-developpement", "developpement-marches", "digitalisation-ux"],
    etudeDeCas: {
      titre: "Refonte e-commerce d'une marque de cosmétiques",
      texte:
        "Refonte complète de la boutique en ligne : parcours d'achat simplifié, performances optimisées et hausse mesurable de la conversion dès le premier mois.",
    },
    temoignage: {
      citation: "Notre nouvelle boutique est plus rapide, plus belle, et surtout elle vend mieux.",
      auteur: "Fondatrice, marque de cosmétiques",
    },
  },
  {
    slug: "finance",
    titre: "Finance",
    enjeux:
      "Les services financiers conjuguent exigence réglementaire, sécurité des données et besoin d'innovation. La digitalisation doit y être à la fois ambitieuse et irréprochable.",
    servicesPertinents: ["cybersecurite-service", "intelligence-artificielle", "data-analyse"],
    etudeDeCas: {
      titre: "Automatisation du traitement documentaire",
      texte:
        "Mise en place d'un pipeline IA d'extraction et de classification de documents financiers, réduisant le traitement manuel de plusieurs heures par jour.",
    },
    temoignage: {
      citation: "Un partenaire qui comprend à la fois la technologie et nos contraintes de conformité.",
      auteur: "Directeur des opérations, services financiers",
    },
  },
  {
    slug: "associations-ong",
    titre: "Associations & ONG",
    enjeux:
      "Avec des moyens limités et des missions essentielles, les associations ont besoin d'outils numériques efficaces, économiques et simples à maintenir — du site web à la collecte de dons.",
    servicesPertinents: ["software-developpement", "formation-ia", "avantages-partenaires"],
    etudeDeCas: {
      titre: "Digitalisation d'une association",
      texte:
        "Site web moderne, outils collaboratifs et formation des bénévoles : une présence numérique professionnelle pour un budget maîtrisé.",
    },
    temoignage: {
      citation: "Nous avons enfin un site à la hauteur de notre mission, et l'équipe sait le faire vivre.",
      auteur: "Présidente d'association",
    },
  },
  {
    slug: "secteur-public",
    titre: "Secteur public",
    enjeux:
      "Les administrations et collectivités doivent offrir des services numériques accessibles à tous, tout en garantissant la souveraineté et la sécurité des données des citoyens.",
    servicesPertinents: ["digitalisation-ux", "cybersecurite-service", "formation-ia"],
    etudeDeCas: {
      titre: "Modernisation d'un service aux citoyens",
      texte:
        "Refonte UX d'un téléservice : démarches simplifiées, accessibilité renforcée et baisse significative des demandes d'assistance.",
    },
    temoignage: {
      citation: "Une approche pédagogue qui a embarqué nos agents du début à la fin.",
      auteur: "Responsable de service public",
    },
  },
  {
    slug: "education",
    titre: "Éducation",
    enjeux:
      "Écoles, centres de formation et universités doivent intégrer l'IA et les outils numériques dans leurs pratiques — pour leurs équipes comme pour leurs apprenants.",
    servicesPertinents: ["formation-ia", "software-developpement", "hardware-connectivite"],
    etudeDeCas: {
      titre: "Programme IA pour un centre de formation",
      texte:
        "Conception d'un parcours d'initiation à l'IA générative pour les formateurs, déployé ensuite auprès de l'ensemble des apprenants.",
    },
    temoignage: {
      citation: "Nos formateurs sont passés de la méfiance à la maîtrise en quelques semaines.",
      auteur: "Directeur de centre de formation",
    },
  },
];
