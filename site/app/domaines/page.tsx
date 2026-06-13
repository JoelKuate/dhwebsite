import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import { domaines } from "@/data/domaines";

export const metadata = { title: "Domaines d'action" };

export default function DomainesPage() {
  return (
    <>
      <PageHero
        eyebrow="Domaines d'action"
        title="Cinq engagements pour votre réussite"
        subtitle="Notre vision de la transformation numérique, organisée en cinq domaines d'action concrets."
        variant="accent"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {domaines.map((d) => (
              <Link
                key={d.slug}
                href={`/domaines/${d.slug}`}
                className="group block rounded-2xl border border-line p-7 transition-all hover:border-ink/30 hover:shadow-lg"
              >
                <p className="text-lg font-extrabold tracking-tight">{d.titre}</p>
                <p className="mt-2 text-sm text-muted">{d.accroche}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                  En savoir plus
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
