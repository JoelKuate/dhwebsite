import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import Button from "@/components/ui/Button";
import { poles } from "@/data/poles";
import { SITE } from "@/data/site";

export const metadata = { title: "Expertises" };

export default function ExpertisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Expertises"
        title="Une chaîne de valeur, du conseil aux produits"
        subtitle="Conseiller, Construire, Opérer, Former, Investir — cinq pôles articulés, avec la souveraineté en couche transversale."
        scene="code"
      />

      <section className="py-16 md:py-20">
        <Container>
          {/* Chaîne de valeur */}
          <p className="eyebrow text-accent">Conseiller → Construire → Opérer → Former → Investir</p>
          <div className="mt-8 space-y-5">
            {poles.map((p) => (
              <Link
                key={p.slug}
                href={`/expertises/${p.slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-lg md:grid-cols-[200px_1fr_220px]"
              >
                <div className="flex items-center gap-4 border-b border-line p-7 md:border-b-0 md:border-r">
                  <span className="font-display text-4xl font-black text-accent/25">{p.numero}</span>
                  <div>
                    <p className="font-display text-xl font-extrabold tracking-tight">{p.nom}</p>
                    <p className="text-xs text-muted">{p.sous}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-7">
                  <p className="font-semibold text-ink/90">{p.promesse}</p>
                  <p className="mt-2 text-sm text-muted">{p.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Découvrir le pôle
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
                <div className="hidden md:block">
                  <SceneIllustration scene={p.scene} className="h-full w-full" />
                </div>
              </Link>
            ))}
          </div>

          {/* Souveraineté transversale */}
          <div className="mt-10 rounded-2xl border border-accent/20 bg-accent/[0.04] p-7 md:flex md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-accent">Couche transversale</p>
              <p className="mt-2 font-display text-xl font-extrabold tracking-tight">
                Souveraineté & confiance
              </p>
              <p className="mt-1 max-w-xl text-sm text-muted">
                Présente dans chaque pôle : arbitrage hyperscalers / solutions souveraines, conformité
                AI Act, RGPD, NIS2 / CyFun.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button href="/souverainete" variant="dark" arrow>
                Voir la page Souveraineté
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[#070708] py-16 text-center text-white">
        <Container>
          <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
            De la stratégie à l&apos;exécution, jusqu&apos;à vos propres actifs.
          </h2>
          <div className="mt-6 flex justify-center">
            <Button href={SITE.rdvUrl} arrow>
              Parler de votre projet
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
