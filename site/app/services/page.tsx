import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import EngagementModels from "@/components/sections/EngagementModels";
import { categories, services } from "@/data/services";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Une offre complète, comme un grand cabinet"
        subtitle="Six familles de services couvrant tout le cycle de votre transformation numérique, du diagnostic au déploiement."
        variant="blue"
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="space-y-12">
            {categories.map((c) => (
              <div key={c.slug}>
                <Link
                  href={`/services/${c.slug}`}
                  className="text-2xl font-extrabold tracking-tight hover:text-accent"
                >
                  {c.titre} →
                </Link>
                <p className="mt-1 max-w-2xl text-sm text-muted">{c.description}</p>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {services
                    .filter((s) => s.categorie === c.slug)
                    .map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${c.slug}/${s.slug}`}
                        className="block rounded-xl border border-line p-5 transition-all hover:border-ink/30 hover:shadow-md"
                      >
                        <p className="text-sm font-bold">{s.titre}</p>
                        <p className="mt-1 text-xs text-muted">{s.accroche}</p>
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
