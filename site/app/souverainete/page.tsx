import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Souveraineté & confiance",
  description:
    "Audit de souveraineté, architecture hybride, conformité AI Act, RGPD, NIS2 / CyFun et IA souveraine.",
};

const OFFRE = [
  {
    titre: "Audit de souveraineté et de dépendance",
    texte: "Où sont vos données, sous quelle juridiction, avec quels risques — et quel plan d'action.",
  },
  {
    titre: "Architecture hybride",
    texte:
      "Hyperscalers pour les charges non sensibles, solutions souveraines (OVHcloud, Mistral, déploiements privés) pour les données critiques.",
  },
  {
    titre: "Conformité réglementaire",
    texte: "AI Act, RGPD, NIS2 / CyFun, critères de souveraineté des marchés publics.",
  },
  {
    titre: "IA souveraine",
    texte: "Déploiement privé de modèles (Mistral, open-weight), RAG sur infrastructure maîtrisée.",
  },
];

export default function SouverainetePage() {
  return (
    <>
      {/* Hero sombre */}
      <section className="relative overflow-hidden bg-[#0a1a30] py-20 text-white md:py-28">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-[#7cc7ff]">Souveraineté &amp; confiance</p>
            <h1 className="mt-4 font-display text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04]">
              Souverain par défaut.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300">
              La dépendance numérique a un coût stratégique et financier. La souveraineté n&apos;oppose
              pas performance et indépendance : elle s&apos;organise. Chaque donnée au bon endroit,
              selon sa sensibilité.
            </p>
            <div className="mt-8">
              <Button href={SITE.rdvUrl} arrow>
                Demander un audit de souveraineté
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <SceneIllustration scene="shield" tone="light" className="w-full" />
          </div>
        </Container>
      </section>

      {/* Le coût de la dépendance */}
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <p className="eyebrow text-accent">Le moment</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            La souveraineté est devenue un critère d&apos;achat
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            En 2026, l&apos;Europe a publié un référentiel chiffré de souveraineté du cloud et engagé
            des marchés-cadres dédiés. Les administrations devront migrer leurs données sensibles vers
            des fournisseurs certifiés européens, et les marchés publics intègrent désormais des
            critères de souveraineté. Pour les entreprises, l&apos;approche qui s&apos;impose est
            hybride. Conseiller cette articulation est une compétence rare — c&apos;est l&apos;un de
            nos piliers.
          </p>
        </Container>
      </section>

      {/* L'offre */}
      <section className="bg-soft py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Notre offre</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Quatre leviers pour reprendre la main
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {OFFRE.map((o, i) => (
              <div key={o.titre} className="rounded-2xl border border-line bg-white p-7">
                <span className="font-display text-2xl font-black text-accent/30">0{i + 1}</span>
                <p className="mt-2 font-display text-lg font-extrabold tracking-tight">{o.titre}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cadre réglementaire */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Cadre réglementaire</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {["AI Act", "RGPD", "NIS2", "CyFun", "Marchés publics", "EUCS"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-accent py-16 text-center">
        <Container>
          <h2 className="font-display text-3xl font-black tracking-tight text-white md:text-4xl">
            Où sont vraiment vos données ?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">
            Un audit de souveraineté pour le savoir — et un plan d&apos;action clair pour reprendre la
            main.
          </p>
          <div className="mt-7 flex justify-center">
            <Button href={SITE.rdvUrl} variant="white" arrow>
              Demander un audit de souveraineté
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
