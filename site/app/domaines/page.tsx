import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { domaines } from "@/data/domaines";

export const metadata = { title: "Domaines d'action" };

export default function DomainesPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          kicker="Domaines d'action"
          title="Cinq engagements pour votre réussite"
          subtitle="Notre vision de la transformation numérique, organisée en cinq domaines d'action concrets."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {domaines.map((d) => (
            <Link
              key={d.slug}
              href={`/domaines/${d.slug}`}
              className="block rounded-lg border border-neutral-200 p-7 transition-shadow hover:shadow-md"
            >
              <p className="text-lg font-bold">{d.titre}</p>
              <p className="mt-2 text-sm text-muted">{d.accroche}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
