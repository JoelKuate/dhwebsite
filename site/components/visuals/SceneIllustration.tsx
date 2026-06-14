// Icônes en ligne fine, plates et raffinées. Monochrome.
// Par défaut bleu nuit (#0b1d3a) ; ton "light" (bleu clair) pour les fonds sombres.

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

function Paths({ scene }: { scene: Scene }) {
  switch (scene) {
    case "ai":
      return (
        <>
          <circle cx="200" cy="150" r="30" />
          <circle cx="110" cy="96" r="11" />
          <circle cx="292" cy="104" r="11" />
          <circle cx="150" cy="236" r="11" />
          <circle cx="262" cy="232" r="11" />
          <path d="M177 134 L121 105 M223 137 L281 113 M184 173 L156 226 M221 172 L253 223" />
        </>
      );
    case "transform":
      return (
        <>
          <rect x="120" y="120" width="124" height="92" rx="14" />
          <rect x="156" y="92" width="124" height="92" rx="14" />
          <path d="M180 122 h76 M180 142 h56" />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M200 74 l76 28 v52 c0 47 -38 75 -76 90 c-38 -15 -76 -43 -76 -90 v-52 z" />
          <path d="M172 150 l20 20 l40 -44" />
        </>
      );
    case "learn":
      return (
        <>
          <path d="M200 96 l92 32 l-92 32 l-92 -32 z" />
          <path d="M152 145 v36 c0 13 96 13 96 0 v-36" />
          <path d="M292 128 v52" />
        </>
      );
    case "signal":
      return (
        <>
          <path d="M150 176 a70 70 0 0 1 100 0" />
          <path d="M172 180 a40 40 0 0 1 56 0" />
          <circle cx="200" cy="192" r="7" />
        </>
      );
    case "scale":
      return (
        <>
          <path d="M200 96 v116 M130 120 h140 M170 212 h60" />
          <path d="M112 120 l-16 40 h32 z M288 120 l-16 40 h32 z" />
        </>
      );
    case "cart":
      return (
        <>
          <path d="M138 120 h128 l-14 88 h-100 z" />
          <path d="M168 120 v-8 a32 32 0 0 1 64 0 v8" />
        </>
      );
    case "chart":
      return (
        <>
          <path d="M118 212 h164" />
          <rect x="132" y="166" width="30" height="40" rx="5" />
          <rect x="185" y="128" width="30" height="78" rx="5" />
          <rect x="238" y="98" width="30" height="108" rx="5" />
        </>
      );
    case "heart":
      return (
        <path d="M200 212 c-60 -40 -88 -74 -88 -106 a38 38 0 0 1 88 -20 a38 38 0 0 1 88 20 c0 32 -28 66 -88 106 z" />
      );
    case "building":
      return (
        <>
          <path d="M118 120 l82 -40 l82 40" />
          <path d="M138 120 v90 M178 120 v90 M222 120 v90 M262 120 v90" />
          <path d="M108 210 h184" />
        </>
      );
    case "book":
      return (
        <>
          <path d="M200 108 c-26 -18 -62 -18 -86 -8 v104 c24 -10 60 -10 86 8 z" />
          <path d="M200 108 c26 -18 62 -18 86 -8 v104 c-24 -10 -60 -10 -86 8 z" />
        </>
      );
    case "code":
      return (
        <>
          <path d="M168 116 l-42 38 l42 38 M232 116 l42 38 l-42 38" />
          <path d="M212 106 l-24 96" />
        </>
      );
    case "spark":
      return (
        <>
          <path d="M200 86 l20 62 l62 20 l-62 20 l-20 62 l-20 -62 l-62 -20 l62 -20 z" />
          <circle cx="294" cy="106" r="8" />
        </>
      );
  }
}

export default function SceneIllustration({
  scene,
  tone = "navy",
  className = "",
}: {
  scene: Scene;
  tone?: "navy" | "light";
  className?: string;
}) {
  const color = tone === "light" ? "#8fd0ff" : "#0b1d3a";
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="Illustration"
      fill="none"
      stroke={color}
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Paths scene={scene} />
    </svg>
  );
}
