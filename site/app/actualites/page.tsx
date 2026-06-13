import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getArticles } from "@/lib/articles";

export const metadata = { title: "Actualités" };

export default function ActualitesPage() {
  const articles = getArticles();
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          kicker="Actualités"
          title="Analyses, conseils et nouveautés"
          subtitle="Le regard de nos experts sur la transformation numérique."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/actualites/${a.slug}`}
              className="block overflow-hidden rounded-lg border border-neutral-200 transition-shadow hover:shadow-md"
            >
              <div className="h-36 bg-gradient-to-br from-neutral-100 to-neutral-200" />
              <div className="p-5">
                <p className="text-xs text-muted">{a.date}</p>
                <p className="mt-1 font-bold">{a.titre}</p>
                <p className="mt-2 text-sm text-muted">{a.resume}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
