import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import EngagementModels from "@/components/sections/EngagementModels";
import SceneIllustration, { SERVICE_SCENE } from "@/components/visuals/SceneIllustration";
import { categories, services } from "@/data/services";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Une offre complète, comme un grand cabinet"
        subtitle="Six familles de services couvrant tout le cycle de votre transformation numérique, du diagnostic au déploiement."
        scene="transform"
        tint="blue"
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="space-y-14">
            {categories.map((c) => (
              <div key={c.slug}>
                <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
                  <div>
                    <Link
                      href={`/services/${c.slug}`}
                      className="text-2xl font-extrabold tracking-tight hover:text-accent"
                    >
                      {c.titre}
                    </Link>
                    <p className="mt-1 max-w-2xl text-sm text-muted">{c.description}</p>
                  </div>
                  <Link
                    href={`/services/${c.slug}`}
                    className="hidden whitespace-nowrap text-sm font-semibold text-accent hover:underline sm:block"
                  >
                    Voir tout →
                  </Link>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {services
                    .filter((s) => s.categorie === c.slug)
                    .map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${c.slug}/${s.slug}`}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-lg"
                      >
                        <div className="bg-gradient-to-br from-soft to-white">
                          <SceneIllustration scene={SERVICE_SCENE[s.slug]} className="h-36 w-full" />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          <p className="font-extrabold tracking-tight">{s.titre}</p>
                          <p className="mt-1.5 text-sm text-muted">{s.accroche}</p>
                          {/* Ce que ça inclut concrètement */}
                          <ul className="mt-4 space-y-1.5">
                            {s.benefices.slice(0, 3).map((b) => (
                              <li key={b.titre} className="flex items-center gap-2 text-[13px] text-ink/80">
                                <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                                {b.titre}
                              </li>
                            ))}
                          </ul>
                          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                            En savoir plus
                            <span className="transition-transform group-hover:translate-x-0.5">→</span>
                          </span>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <EngagementModels />
    </>
  );
}
