import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import { solutions } from "@/data/solutions";

export const metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Nos produits phares"
        subtitle="Deux solutions propriétaires nées de notre pratique de terrain, en conseil et en réalisation."
        variant="accent"
        dark
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {solutions.map((s, i) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group relative block overflow-hidden rounded-2xl border border-line p-8 transition-all hover:shadow-xl"
              >
                <div
                  className="absolute right-0 top-0 h-40 w-40 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                  style={{ background: i === 0 ? "var(--color-accent)" : "var(--color-blue)" }}
                />
                <div className="relative">
                  <span className="eyebrow text-accent">
                    {i === 0 ? "IA juridique" : "Productivité"}
                  </span>
                  <p className="mt-3 text-3xl font-black tracking-tight">{s.nom}</p>
                  <p className="mt-3 max-w-sm text-muted">{s.accroche}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                    {s.cta.label}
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
