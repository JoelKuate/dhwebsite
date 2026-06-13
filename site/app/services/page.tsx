import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { categories, services } from "@/data/services";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          kicker="Services"
          title="Une offre complète, comme un grand cabinet"
          subtitle="Six familles de services couvrant tout le cycle de votre transformation numérique."
        />
        <div className="space-y-10">
          {categories.map((c) => (
            <div key={c.slug}>
              <Link href={`/services/${c.slug}`} className="text-xl font-extrabold hover:text-accent">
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
                      className="block rounded-lg border border-neutral-200 p-5 transition-shadow hover:shadow-md"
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
  );
}
