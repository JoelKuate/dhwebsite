import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import { solutions } from "@/data/solutions";

export const metadata = { title: "Solutions" };

const SOLUTION_SCENE = { jurisis: "scale", indibot: "spark" } as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Nos produits phares"
        subtitle="Deux solutions propriétaires nées de notre pratique de terrain, en conseil et en réalisation."
        scene="spark"
        tint="accent"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {solutions.map((s, i) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-xl"
              >
                <div className="bg-gradient-to-br from-soft to-white">
                  <SceneIllustration
                    scene={SOLUTION_SCENE[s.slug as keyof typeof SOLUTION_SCENE]}
                    className="h-48 w-full"
                  />
                </div>
                <div className="p-8">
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
