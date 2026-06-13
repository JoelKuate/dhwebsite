// Bibliothèque d'illustrations SVG originales, une scène distincte par thème.
// Posées sur fond clair/coloré (jamais un bloc noir).

type Scene =
  | "ai"
  | "transform"
  | "shield"
  | "learn"
  | "signal"
  | "scale"
  | "cart"
  | "chart"
  | "heart"
  | "building"
  | "book"
  | "code"
  | "spark";

const PALETTES: Record<Scene, [string, string]> = {
  ai: ["#f03e2f", "#fdb022"],
  transform: ["#2f6bff", "#7c5cff"],
  shield: ["#0e9f6e", "#2f6bff"],
  learn: ["#7c5cff", "#f03e2f"],
  signal: ["#2f6bff", "#22d3ee"],
  scale: ["#f03e2f", "#7c5cff"],
  cart: ["#fdb022", "#f03e2f"],
  chart: ["#0e9f6e", "#2f6bff"],
  heart: ["#f03e2f", "#ff7a45"],
  building: ["#475569", "#2f6bff"],
  book: ["#7c5cff", "#2f6bff"],
  code: ["#0c0c0d", "#2f6bff"],
  spark: ["#fdb022", "#7c5cff"],
};

// slug → scène (variation garantie)
export const DOMAINE_SCENE: Record<string, Scene> = {
  "ia-competitivite": "ai",
  "transformation-digitale": "transform",
  cybersecurite: "shield",
  "formation-talents": "learn",
  connectivite: "signal",
};

export const SECTEUR_SCENE: Record<string, Scene> = {
  juridique: "scale",
  "ecommerce-retail": "cart",
  finance: "chart",
  "associations-ong": "heart",
  "secteur-public": "building",
  education: "book",
};

export const SERVICE_SCENE: Record<string, Scene> = {
  "intelligence-artificielle": "ai",
  "digitalisation-ux": "transform",
  "software-developpement": "code",
  "cybersecurite-service": "shield",
  legaltech: "scale",
  "hardware-connectivite": "signal",
  "documents-outils-service": "book",
  "developpement-marches": "cart",
  "data-analyse": "chart",
  "formation-ia": "learn",
  "avantages-partenaires": "spark",
};

function Motif({ scene, c1, c2 }: { scene: Scene; c1: string; c2: string }) {
  const g = `url(#grad-${scene})`;
  switch (scene) {
    case "ai":
      return (
        <g>
          {[[120, 90], [300, 110], [110, 220], [310, 215]].map(([x, y], i) => (
            <line key={i} x1="210" y1="155" x2={x} y2={y} stroke={c1} strokeOpacity="0.35" strokeWidth="2" />
          ))}
          <circle cx="210" cy="155" r="34" fill={g} />
          <circle cx="210" cy="155" r="12" fill="#fff" fillOpacity="0.85" />
          <circle cx="120" cy="90" r="13" fill={c2} />
          <circle cx="300" cy="110" r="11" fill={c1} />
          <circle cx="110" cy="220" r="10" fill={c1} />
          <circle cx="310" cy="215" r="14" fill={c2} />
        </g>
      );
    case "transform":
      return (
        <g>
          <rect x="120" y="150" width="150" height="100" rx="12" fill="#fff" stroke="#e7e6e3" />
          <rect x="150" y="115" width="150" height="100" rx="12" fill="#fff" stroke="#e7e6e3" />
          <rect x="180" y="80" width="150" height="100" rx="12" fill={g} />
          <path d="M205 130 l22 22 l40 -44" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "shield":
      return (
        <g>
          <path d="M210 70 l90 32 v60 c0 55 -45 88 -90 105 c-45 -17 -90 -50 -90 -105 v-60 z" fill={g} />
          <path d="M170 158 l28 28 l54 -58" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "learn":
      return (
        <g>
          <path d="M210 95 l110 42 l-110 42 l-110 -42 z" fill={g} />
          <path d="M150 165 v44 c0 18 120 18 120 0 v-44" stroke={c1} strokeWidth="8" fill="none" />
          <line x1="320" y1="137" x2="320" y2="195" stroke={c2} strokeWidth="6" strokeLinecap="round" />
          <circle cx="320" cy="200" r="8" fill={c2} />
        </g>
      );
    case "signal":
      return (
        <g>
          {[40, 70, 100].map((r, i) => (
            <path
              key={i}
              d={`M210 ${175 - r} a ${r} ${r} 0 0 1 ${r} ${r}`}
              transform="rotate(-45 210 175)"
              stroke={i === 2 ? c2 : c1}
              strokeOpacity={1 - i * 0.25}
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <circle cx="210" cy="175" r="16" fill={g} />
          <circle cx="300" cy="235" r="10" fill={c2} />
        </g>
      );
    case "scale":
      return (
        <g>
          <line x1="210" y1="80" x2="210" y2="235" stroke={c1} strokeWidth="8" strokeLinecap="round" />
          <line x1="120" y1="110" x2="300" y2="110" stroke={c1} strokeWidth="8" strokeLinecap="round" />
          <circle cx="210" cy="78" r="12" fill={g} />
          <path d="M95 110 l25 55 h-50 z" fill={g} />
          <path d="M325 110 l25 55 h-50 z" fill={c2} />
          <rect x="170" y="235" width="80" height="12" rx="6" fill={c1} />
        </g>
      );
    case "cart":
      return (
        <g>
          <path d="M140 120 h160 l-18 110 h-124 z" fill={g} />
          <path d="M170 120 v-12 a40 40 0 0 1 80 0 v12" stroke={c1} strokeWidth="9" fill="none" strokeLinecap="round" />
          <circle cx="175" cy="252" r="13" fill={c1} />
          <circle cx="270" cy="252" r="13" fill={c1} />
        </g>
      );
    case "chart":
      return (
        <g>
          <rect x="120" y="180" width="36" height="70" rx="6" fill={c1} />
          <rect x="175" y="140" width="36" height="110" rx="6" fill={g} />
          <rect x="230" y="105" width="36" height="145" rx="6" fill={c2} />
          <circle cx="305" cy="110" r="26" fill={c2} />
          <circle cx="305" cy="110" r="11" fill="#fff" fillOpacity="0.85" />
        </g>
      );
    case "heart":
      return (
        <g>
          <path
            d="M210 235 c-70 -45 -100 -85 -100 -120 a45 45 0 0 1 100 -22 a45 45 0 0 1 100 22 c0 35 -30 75 -100 120 z"
            fill={g}
          />
          <circle cx="120" cy="100" r="9" fill={c2} />
          <circle cx="305" cy="105" r="11" fill={c1} />
        </g>
      );
    case "building":
      return (
        <g>
          <path d="M115 120 l95 -42 l95 42 z" fill={g} />
          {[130, 175, 220, 265].map((x) => (
            <rect key={x} x={x} y="125" width="20" height="100" rx="3" fill={c2} />
          ))}
          <rect x="105" y="230" width="210" height="16" rx="5" fill={c1} />
        </g>
      );
    case "book":
      return (
        <g>
          <path d="M210 110 c-30 -22 -75 -22 -100 -10 v120 c25 -12 70 -12 100 10 z" fill={g} />
          <path d="M210 110 c30 -22 75 -22 100 -10 v120 c-25 -12 -70 -12 -100 10 z" fill={c2} />
          <line x1="210" y1="110" x2="210" y2="230" stroke="#fff" strokeOpacity="0.6" strokeWidth="4" />
        </g>
      );
    case "code":
      return (
        <g>
          <rect x="105" y="95" width="210" height="130" rx="14" fill={g} />
          <path d="M175 140 l-26 25 l26 25" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M245 140 l26 25 l-26 25" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="210" y1="128" x2="195" y2="202" stroke="#fff" strokeOpacity="0.7" strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case "spark":
      return (
        <g>
          <path d="M210 80 l24 70 l70 24 l-70 24 l-24 70 l-24 -70 l-70 -24 l70 -24 z" fill={g} />
          <circle cx="300" cy="110" r="10" fill={c1} />
          <circle cx="120" cy="220" r="9" fill={c2} />
        </g>
      );
  }
}

export default function SceneIllustration({
  scene,
  className = "",
}: {
  scene: Scene;
  className?: string;
}) {
  const [c1, c2] = PALETTES[scene];
  return (
    <svg viewBox="0 0 420 320" className={className} role="img" aria-label="Illustration" fill="none">
      <defs>
        <linearGradient id={`grad-${scene}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <radialGradient id={`blob-${scene}`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor={c1} stopOpacity="0.22" />
          <stop offset="1" stopColor={c1} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="420" height="320" fill={`url(#blob-${scene})`} />
      <ellipse cx="210" cy="165" rx="150" ry="100" stroke={c1} strokeOpacity="0.18" strokeWidth="1.5" />
      <ellipse cx="210" cy="165" rx="100" ry="66" stroke={c2} strokeOpacity="0.22" strokeWidth="1.5" />
      <Motif scene={scene} c1={c1} c2={c2} />
      <circle cx="78" cy="150" r="5" fill={c2} />
      <circle cx="350" cy="120" r="4" fill={c1} />
      <circle cx="340" cy="250" r="6" fill={c2} />
    </svg>
  );
}
