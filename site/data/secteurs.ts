import type { Secteur } from "./types";

export const secteurs: Secteur[] = [
  {
    slug: "sante",
    titre: "Santé",
    enjeux:
      "Hôpitaux, cabinets médicaux et maisons de repos doivent gagner du temps clinique et administratif sans compromettre la confidentialité des données patients. L'IA documentaire et la BI changent l'échelle — à condition d'être déployées avec rigueur.",
    casUsage: [
      "Agents IA et RAG sur la documentation médicale et les protocoles",
      "Analyse documentaire et synthèse de dossiers",
      "Tableaux de bord d'activité et de pilotage (BI)",
    ],
    technologies: ["Claude", "RAG", "Power BI", "Databricks"],
    scene: "heart",
  },
  {
    slug: "industrie",
    titre: "Industrie 4.0",
    enjeux:
      "Les industriels digitalisent la production, la maintenance et la supervision. L'enjeu : connecter l'atelier au système d'information, exploiter la donnée machine et anticiper plutôt que subir.",
    casUsage: [
      "ERP de production : Odoo Manufacturing, ERPNext",
      "Supervision et maintenance : SCADA, GMAO",
      "Analytics industriel : Power BI, Databricks",
    ],
    technologies: ["Odoo", "ERPNext", "SCADA", "Power BI"],
    scene: "transform",
  },
  {
    slug: "secteur-public",
    titre: "Secteur public & institutionnel",
    enjeux:
      "Administrations, ambassades et organismes doivent offrir des services accessibles tout en garantissant la souveraineté et la sécurité des données citoyennes. La conformité et l'information vérifiée sont au cœur du sujet.",
    casUsage: [
      "Souveraineté et conformité (AI Act, RGPD, NIS2 / CyFun)",
      "Dématérialisation et workflows documentaires",
      "Neutralité et information vérifiée",
    ],
    technologies: ["OVHcloud", "Mistral", "SharePoint", "CyFun"],
    scene: "building",
  },
  {
    slug: "pme-independants",
    titre: "PME & indépendants",
    enjeux:
      "Avec des moyens limités, PME et indépendants ont besoin d'une digitalisation accessible et d'automatisations qui libèrent du temps. L'IA bien outillée devient un multiplicateur, pas un gadget.",
    casUsage: [
      "Digitalisation accessible et automatisation des tâches",
      "Assistant IA des indépendants (Indibot)",
      "CRM et facturation (Odoo, HubSpot)",
    ],
    technologies: ["Indibot", "n8n", "Odoo", "HubSpot"],
    scene: "spark",
  },
  {
    slug: "droit",
    titre: "Droit & professions réglementées",
    enjeux:
      "Cabinets et professions réglementées font face à la pression sur les délais et les coûts, alors que la recherche et la production documentaire restent chronophages. L'IA sourcée et confidentielle change la donne.",
    casUsage: [
      "Assistant juridique IA sourcé (Jurisis)",
      "Automatisation documentaire et workflows",
      "Recherche augmentée sur vos fonds documentaires",
    ],
    technologies: ["Jurisis", "RAG", "Agents IA"],
    scene: "scale",
  },
  {
    slug: "education",
    titre: "Éducation & formation",
    enjeux:
      "Écoles, centres de formation et universités intègrent l'IA dans leurs pratiques, pour leurs équipes comme pour leurs apprenants. L'enjeu : outiller les formateurs et moderniser les dispositifs d'apprentissage.",
    casUsage: [
      "LMS : Moodle, TalentLMS, LearnDash",
      "Production pédagogique : Articulate 360, FormIA",
      "Formation des formateurs à l'IA générative",
    ],
    technologies: ["FormIA", "Moodle", "Articulate 360"],
    scene: "book",
  },
];
