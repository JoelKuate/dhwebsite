import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { solutions } from "@/data/solutions";

export const metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (
    <section className="bg-ink py-20">
      <Container>
        <SectionHeading
          kicker="Solutions"
          title="Nos produits phares"
          subtitle="Deux solutions propriétaires nées de nos projets clients."
          dark
        />
        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((s) => (
            <Link
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="block rounded-lg bg-neutral-900 p-8 transition-colors hover:bg-neutral-800"
            >
              <p className="text-2xl font-extrabold text-white">{s.nom}</p>
              <p className="mt-2 text-neutral-400">{s.accroche}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
