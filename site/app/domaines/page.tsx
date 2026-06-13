import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import SceneIllustration, { DOMAINE_SCENE } from "@/components/visuals/SceneIllustration";
import { domaines } from "@/data/domaines";

export const metadata = { title: "Domaines d'action" };

export default function DomainesPage() {
  return (
    <>
      <PageHero
        eyebrow="Domaines d'action"
        title="Cinq engagements pour votre réussite"
        subtitle="Notre vision de la transformation numérique, organisée en cinq domaines d'action concrets."
        scene="ai"
        tint="accent"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {domaines.map((d) => (
              <Link
                key={d.slug}
                href={`/domaines/${d.slug}`}
                className="group grid grid-cols-[1fr_140px] overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-lg"
              >
                <div className="p-7">
                  <p className="text-lg font-extrabold tracking-tight">{d.titre}</p>
                  <p className="mt-2 text-sm text-muted">{d.accroche}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                    En savoir plus
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
                <div className="bg-gradient-to-br from-soft to-white">
                  <SceneIllustration scene={DOMAINE_SCENE[d.slug]} className="h-full w-full" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
