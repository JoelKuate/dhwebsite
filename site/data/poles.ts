import type { Scene } from "@/components/visuals/SceneIllustration";

export interface Practice {
  titre: string;
  points: string[];
}

export interface Pole {
  slug: string;
  numero: string;
  nom: string;
  sous: string;
  promesse: string;
  description: string;
  practices: Practice[];
  technologies: string[];
  formats: string[];
  scene: Scene;
}

export const poles: Pole[] = [
  {
    slug: "conseiller",
    numero: "01",
    nom: "Conseiller",
    sous: "Advisory",
    promesse: "Transformer l'ambition IA en feuille de route exécutable.",
    description:
      "Le pôle stratégique, point d'entrée des grandes missions. Nous aidons les directions à décider : où l'IA crée de la valeur, comment la gouverner, quelle architecture et quel arbitrage souverain retenir.",
    practices: [
      {
        titre: "Conseil en intelligence artificielle",
        points: [
          "Stratégie IA et feuille de route",
          "Cas d'usage priorisés (faisabilité × impact)",
          "Gouvernance IA et conformité AI Act",
          "Audit IA et évaluation de maturité",
          "Adoption et conduite du changement",
        ],
      },
      {
        titre: "Transformation numérique",
        points: [
          "Cartographie et réingénierie des processus (BPMN)",
          "Dématérialisation et optimisation opérationnelle",
          "Urbanisation du système d'information",
        ],
      },
      {
        titre: "Data et BI",
        points: [
          "Gouvernance des données",
          "Architecture data et stratégie lakehouse",
          "KPI et reporting exécutif",
        ],
      },
      {
        titre: "Architecture et cloud",
        points: [
          "Architecture applicative, APIs, DevOps",
          "Stratégie cloud et arbitrage souverain / hyperscaler",
        ],
      },
    ],
    technologies: ["AI Act", "BPMN", "Lakehouse", "API", "DevOps"],
    formats: [
      "Diagnostic flash (audit de maturité IA en quelques jours)",
      "Sprint de cadrage",
      "Schéma directeur IA / data",
      "Accompagnement de direction",
    ],
    scene: "ai",
  },
  {
    slug: "construire",
    numero: "02",
    nom: "Construire",
    sous: "Build & Integrate",
    promesse: "Là où la stratégie devient système.",
    description:
      "Le pôle exécution. Nous intégrons les meilleures technologies du marché et développons sur mesure ce qui n'existe pas encore : agents IA, automatisations, applications, data, ERP.",
    practices: [
      {
        titre: "IA générative et agents",
        points: [
          "Intégration des grands modèles : OpenAI, Claude, Gemini, Copilot, Mistral",
          "Copilotes métiers, GPT personnalisés, RAG sur vos documents",
          "Conception et déploiement d'agents IA spécialisés",
          "Veille stratégique augmentée",
        ],
      },
      {
        titre: "Automatisation et agents",
        points: [
          "n8n (revente, hébergement, développement), Make, Zapier",
          "Orchestration multi-agents : LangGraph, CrewAI",
          "Serveurs MCP et intégration d'outils",
        ],
      },
      {
        titre: "Data et analytics",
        points: [
          "Databricks, Microsoft Fabric, Snowflake",
          "Restitution : Power BI, Tableau, BigQuery",
          "Pipelines, qualité et gouvernance opérationnelle",
        ],
      },
      {
        titre: "ERP, CRM et digital workplace",
        points: [
          "Odoo (CRM, RH, compta, stock, production, e-commerce)",
          "HubSpot, Salesforce, Monday.com, Notion, Atlassian",
        ],
      },
      {
        titre: "Cloud, Low-code, Cyber, GED, E-commerce",
        points: [
          "Azure, AWS, Google Cloud, OVHcloud souverain, Vercel",
          "Bubble, FlutterFlow, Lovable, Retool",
          "CrowdStrike, Defender, Cloudflare — audit CyFun",
          "SharePoint, Workspace, DocuSign — workflows documentaires",
          "Shopify, WooCommerce, PrestaShop",
        ],
      },
    ],
    technologies: [
      "OpenAI",
      "Claude",
      "Mistral",
      "n8n",
      "Databricks",
      "Odoo",
      "Power BI",
      "Azure",
      "Shopify",
    ],
    formats: ["Projet au forfait", "Intégration & revente", "Build sur mesure", "POC agent IA"],
    scene: "code",
  },
  {
    slug: "operer",
    numero: "03",
    nom: "Opérer",
    sous: "Managed Services",
    promesse: "Vos systèmes IA, opérés et améliorés en continu.",
    description:
      "Le pôle des revenus récurrents. Nous exploitons, surveillons et optimisons dans la durée les systèmes déployés — pour transformer une mission ponctuelle en relation prévisible.",
    practices: [
      {
        titre: "Les services as-a-Service",
        points: [
          "IA as a Service — support, optimisation, monitoring",
          "Data as a Service — tableaux de bord maintenus en continu",
          "Automation as a Service — exploitation des workflows et agents",
          "CIO as a Service — direction informatique externalisée",
          "CDO as a Service — direction data externalisée",
          "AI Officer as a Service — gouvernance et conformité AI Act continues",
        ],
      },
    ],
    technologies: ["Monitoring", "SLA", "MLOps", "Observabilité"],
    formats: ["Abonnement mensuel", "Forfait de run", "Astreinte et support"],
    scene: "signal",
  },
  {
    slug: "former",
    numero: "04",
    nom: "Former",
    sous: "Academy",
    promesse: "L'adoption ne se décrète pas, elle se forme.",
    description:
      "Le pôle adoption. Notre Academy fait monter en compétence dirigeants et équipes sur l'IA, la data et les outils — avec des parcours certifiants et des cas pratiques issus du terrain.",
    practices: [
      {
        titre: "Catalogue",
        points: [
          "IA : ChatGPT, Claude, Copilot, agents, prompt engineering",
          "Data : SQL, Python, Databricks, Power BI",
          "DevOps : Docker, Git, APIs",
          "No-code, marketing, cybersécurité, UX/UI",
        ],
      },
      {
        titre: "Formats",
        points: [
          "Intra-entreprise et inter-entreprises",
          "Sessions en ligne (formats de 4 h, réservables)",
          "Conférences et keynotes",
          "Parcours certifiants",
        ],
      },
    ],
    technologies: ["Certifiant", "Intra & inter", "En ligne", "Présentiel"],
    formats: ["Formation sur catalogue", "Programme sur mesure", "Conférence / keynote"],
    scene: "learn",
  },
  {
    slug: "investir",
    numero: "05",
    nom: "Investir",
    sous: "Ventures",
    promesse: "Du marché à nos propres actifs technologiques.",
    description:
      "Le pôle des produits propriétaires. Nous revendons et intégrons les meilleures solutions, puis construisons les nôtres. Le conseil finance la R&D ; les produits renforcent le conseil.",
    practices: [
      {
        titre: "La logique en quatre étapes",
        points: [
          "Revendre et intégrer les meilleures solutions du marché",
          "Créer des extensions",
          "Créer des modules complémentaires",
          "Créer nos propres produits",
        ],
      },
      {
        titre: "Nos produits",
        points: [
          "FormIA — le copilote IA des formateurs",
          "Jurisis — assistant juridique IA",
          "Indibot — l'assistant des indépendants",
          "ia4africa.org — référence sur l'IA en Afrique",
        ],
      },
    ],
    technologies: ["SaaS", "Licences", "R&D", "Open-weight"],
    formats: ["Licence produit", "SaaS", "Partenariat de distribution"],
    scene: "spark",
  },
];
