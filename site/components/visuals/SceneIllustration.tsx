// Icônes simples, 2 couleurs maximum : bleu clair (#3ea6ff) + bleu nuit (#0b1d3a).
// Aucune dépendance externe, aucun fond.

export type Scene =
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

const ACCENT = "#3ea6ff"; // bleu clair
const NAVY = "#0b1d3a"; // bleu nuit

// [primaire, secondaire] — on alterne la dominante pour varier sans 3e couleur.
const PALETTES: Record<Scene, [string, string]> = {
  ai: [ACCENT, NAVY],
  transform: [NAVY, ACCENT],
  shield: [ACCENT, NAVY],
  learn: [NAVY, ACCENT],
  signal: [ACCENT, NAVY],
  scale: [NAVY, ACCENT],
  cart: [ACCENT, NAVY],
  chart: [NAVY, ACCENT],
  heart: [ACCENT, NAVY],
  building: [NAVY, ACCENT],
  book: [ACCENT, NAVY],
  code: [NAVY, ACCENT],
  spark: [ACCENT, NAVY],
};

function Motif({ scene, c1, c2 }: { scene: Scene; c1: string; c2: string }) {
  const S = { fill: "none", stroke: c2, strokeWidth: 14, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (scene) {
    case "ai":
      return (
        <g>
          <line x1="200" y1="150" x2="120" y2="95" stroke={c2} strokeWidth="8" />
          <line x1="200" y1="150" x2="285" y2="105" stroke={c2} strokeWidth="8" />
          <line x1="200" y1="150" x2="200" y2="225" stroke={c2} strokeWidth="8" />
          <circle cx="200" cy="150" r="34" fill={c1} />
          <circle cx="120" cy="95" r="16" fill={c2} />
          <circle cx="285" cy="105" r="16" fill={c2} />
          <circle cx="200" cy="225" r="16" fill={c2} />
        </g>
      );
    case "transform":
      return (
        <g>
          <rect x="120" y="120" width="120" height="86" rx="14" fill={c2} />
          <rect x="165" y="95" width="120" height="86" rx="14" fill={c1} />
          <path d="M205 138 l14 14 l28 -30" fill="none" stroke={c2} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "shield":
      return (
        <g>
          <path d="M200 70 l78 28 v52 c0 48 -39 76 -78 92 c-39 -16 -78 -44 -78 -92 v-52 z" fill={c1} />
          <path d="M168 150 l22 22 l44 -46" {...S} stroke={c2} />
        </g>
      );
    case "learn":
      return (
        <g>
          <path d="M200 92 l92 34 l-92 34 l-92 -34 z" fill={c1} />
          <path d="M150 148 v34 c0 14 100 14 100 0 v-34" fill="none" stroke={c2} strokeWidth="12" />
          <line x1="292" y1="126" x2="292" y2="178" stroke={c2} strokeWidth="9" strokeLinecap="round" />
        </g>
      );
    case "signal":
      return (
        <g>
          <path d="M150 175 a 70 70 0 0 1 100 0" {...S} stroke={c1} />
          <path d="M170 178 a 42 42 0 0 1 60 0" {...S} stroke={c1} />
          <circle cx="200" cy="190" r="13" fill={c2} />
        </g>
      );
    case "scale":
      return (
        <g>
          <line x1="200" y1="92" x2="200" y2="210" stroke={c1} strokeWidth="12" strokeLinecap="round" />
          <line x1="128" y1="118" x2="272" y2="118" stroke={c1} strokeWidth="12" strokeLinecap="round" />
          <path d="M112 118 l16 44 h-32 z" fill={c2} />
          <path d="M288 118 l16 44 h-32 z" fill={c2} />
          <rect x="168" y="210" width="64" height="12" rx="6" fill={c1} />
        </g>
      );
    case "cart":
      return (
        <g>
          <path d="M138 118 h128 l-16 92 h-96 z" fill={c1} />
          <path d="M166 118 v-10 a34 34 0 0 1 68 0 v10" fill="none" stroke={c2} strokeWidth="12" strokeLinecap="round" />
        </g>
      );
    case "chart":
      return (
        <g>
          <rect x="128" y="160" width="34" height="62" rx="6" fill={c2} />
          <rect x="183" y="120" width="34" height="102" rx="6" fill={c1} />
          <rect x="238" y="92" width="34" height="130" rx="6" fill={c2} />
        </g>
      );
    case "heart":
      return (
        <path
          d="M200 214 c-62 -40 -90 -76 -90 -108 a40 40 0 0 1 90 -20 a40 40 0 0 1 90 20 c0 32 -28 68 -90 108 z"
          fill={c1}
        />
      );
    case "building":
      return (
        <g>
          <path d="M118 118 l82 -38 l82 38 z" fill={c2} />
          {[136, 178, 220].map((x) => (
            <rect key={x} x={x} y="122" width="24" height="86" rx="3" fill={c1} />
          ))}
          <rect x="108" y="210" width="184" height="14" rx="5" fill={c2} />
        </g>
      );
    case "book":
      return (
        <g>
          <path d="M200 110 c-26 -18 -64 -18 -86 -8 v104 c22 -10 60 -10 86 8 z" fill={c1} />
          <path d="M200 110 c26 -18 64 -18 86 -8 v104 c-22 -10 -60 -10 -86 8 z" fill={c2} />
        </g>
      );
    case "code":
      return (
        <g>
          <path d="M168 116 l-40 38 l40 38" {...S} stroke={c1} />
          <path d="M232 116 l40 38 l-40 38" {...S} stroke={c1} />
          <line x1="212" y1="104" x2="188" y2="204" stroke={c2} strokeWidth="11" strokeLinecap="round" />
        </g>
      );
    case "spark":
      return (
        <g>
          <path d="M200 84 l22 64 l64 22 l-64 22 l-22 64 l-22 -64 l-64 -22 l64 -22 z" fill={c1} />
          <circle cx="292" cy="108" r="12" fill={c2} />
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
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustration" fill="none">
      <Motif scene={scene} c1={c1} c2={c2} />
    </svg>
  );
}
