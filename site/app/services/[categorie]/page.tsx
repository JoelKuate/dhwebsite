import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { categories, services } from "@/data/services";

export function generateStaticParams() {
  return categories.map((c) => ({ categorie: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ categorie: string }> }) {
  const { categorie } = await params;
  const c = categories.find((x) => x.slug === categorie);
  return c ? { title: c.titre, description: c.description } : {};
}

export default async function CategoriePage({
  params,
}: {
  params: Promise<{ categorie: string }>;
}) {
  const { categorie } = await params;
  const cat = categories.find((c) => c.slug === categorie);
  if (!cat) notFound();

  const liste = services.filter((s) => s.categorie === categorie);

  return (
    <section className="py-20">
      <Container>
        <p className="text-xs font-bold uppercase tracking-widest text-accent">Services</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">{cat.titre}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{cat.description}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {liste.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${categorie}/${s.slug}`}
              className="block rounded-lg border border-neutral-200 p-7 transition-shadow hover:shadow-md"
            >
              <p className="text-lg font-bold">{s.titre}</p>
              <p className="mt-2 text-sm text-muted">{s.accroche}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
