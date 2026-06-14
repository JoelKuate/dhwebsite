import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import { produits } from "@/data/produits";

export const metadata = { title: "Produits" };

export default function ProduitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Produits — Ventures"
        title="Nos propres actifs technologiques"
        subtitle="Le conseil et les abonnements financent notre R&D. Nos produits renforcent à leur tour la crédibilité du conseil."
        scene="spark"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {produits.map((p) => (
              <Link
                key={p.slug}
                href={`/produits/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-xl"
              >
                <div>
                  <SceneIllustration scene={p.scene} className="h-44 w-full" />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <span className="eyebrow text-accent">{p.categorie}</span>
                  <p className="mt-3 font-display text-3xl font-black tracking-tight">{p.nom}</p>
                  <p className="mt-2 flex-1 text-muted">{p.accroche}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Découvrir
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
