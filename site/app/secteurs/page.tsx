import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import { secteurs } from "@/data/secteurs";

export const metadata = { title: "Secteurs" };

export default function SecteursPage() {
  return (
    <>
      <PageHero
        eyebrow="Secteurs"
        title="Une expertise par industrie, pas seulement par technologie"
        subtitle="Six secteurs où nous combinons enjeux métier, cas d'usage concrets et technologies maîtrisées."
        scene="building"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {secteurs.map((s) => (
              <Link
                key={s.slug}
                href={`/secteurs/${s.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-lg"
              >
                <div>
                  <SceneIllustration scene={s.scene} className="h-40 w-full" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-lg font-extrabold tracking-tight">{s.titre}</p>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{s.enjeux}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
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
