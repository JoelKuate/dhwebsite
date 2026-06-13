import type { Domaine } from "./types";

export const domaines: Domaine[] = [
  {
    slug: "ia-competitivite",
    titre: "Accélérer la compétitivité par l'IA",
    accroche:
      "L'intelligence artificielle n'est plus une option : c'est le levier de productivité de la décennie.",
    vision:
      "Nous aidons les organisations à identifier, déployer et gouverner des solutions d'IA qui créent un avantage compétitif mesurable — de l'automatisation des tâches répétitives aux assistants métiers sur mesure. Notre conviction : l'IA doit servir votre stratégie, pas l'inverse.",
    servicesLies: ["intelligence-artificielle", "data-analyse", "formation-ia"],
    chiffres: [
      { valeur: "x3", label: "de productivité sur les tâches automatisées" },
      { valeur: "10 000", label: "prompts prêts à l'emploi avec Indibot" },
    ],
  },
  {
    slug: "transformation-digitale",
    titre: "Réussir la transformation digitale",
    accroche:
      "Du site vitrine à la plateforme métier, nous transformons vos processus en expériences numériques.",
    vision:
      "La transformation digitale réussie commence par l'expérience utilisateur. Nous concevons des parcours, des interfaces et des outils qui font gagner du temps à vos équipes et fidélisent vos clients — avec une exigence de qualité digne des plus grands acteurs technologiques.",
    servicesLies: ["digitalisation-ux", "software-developpement", "developpement-marches"],
    chiffres: [
      { valeur: "15+", label: "projets de digitalisation livrés" },
      { valeur: "6", label: "secteurs accompagnés" },
    ],
  },
  {
    slug: "cybersecurite",
    titre: "Sécuriser les organisations",
    accroche:
      "La confiance numérique se construit : audits, bonnes pratiques et protection continue.",
    vision:
      "Chaque organisation, quelle que soit sa taille, est exposée aux risques cyber. Nous rendons la cybersécurité accessible : audits de code et d'infrastructure, sensibilisation des équipes, et mise en place de protections proportionnées à vos enjeux réels.",
    servicesLies: ["cybersecurite-service", "data-analyse"],
    chiffres: [
      { valeur: "100%", label: "des audits suivis d'un plan d'action concret" },
      { valeur: "0", label: "jargon inutile dans nos rapports" },
    ],
  },
  {
    slug: "formation-talents",
    titre: "Former les talents de demain",
    accroche: "La technologie ne vaut que par les personnes qui la maîtrisent.",
    vision:
      "Notre Academy forme dirigeants, équipes et indépendants aux compétences numériques qui comptent : IA générative, productivité digitale, sécurité. Sessions d'info gratuites, ateliers pratiques et réseaux d'apprentissage entre pairs.",
    servicesLies: ["formation-ia", "documents-outils-service"],
    chiffres: [
      { valeur: "3", label: "programmes de formation" },
      { valeur: "100%", label: "de cas pratiques issus du terrain" },
    ],
  },
  {
    slug: "connectivite",
    titre: "Connecter les territoires",
    accroche: "Une connexion fiable est le prérequis de toute ambition numérique.",
    vision:
      "Avec nos solutions hardware et nos installations Starlink, nous garantissons aux organisations — même dans les zones les moins desservies — une connectivité qui maintient leurs équipes productives et leurs services disponibles.",
    servicesLies: ["hardware-connectivite"],
    chiffres: [
      { valeur: "99,9%", label: "de disponibilité visée" },
      { valeur: "48h", label: "délai moyen d'installation" },
    ],
  },
];
