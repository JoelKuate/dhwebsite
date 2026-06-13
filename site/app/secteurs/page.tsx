import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { secteurs } from "@/data/secteurs";

export const metadata = { title: "Secteurs" };

export default function SecteursPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          kicker="Secteurs"
          title="Nous parlons le langage de votre métier"
          subtitle="Six secteurs où nous cumulons réalisations et expertise."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {secteurs.map((s) => (
            <Link
              key={s.slug}
              href={`/secteurs/${s.slug}`}
              className="block rounded-lg border border-neutral-200 p-7 transition-shadow hover:shadow-md"
            >
              <p className="text-lg font-bold">{s.titre}</p>
              <p className="mt-2 line-clamp-3 text-sm text-muted">{s.enjeux}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
