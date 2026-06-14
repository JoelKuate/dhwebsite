import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import { getArticles } from "@/lib/articles";

export const metadata = { title: "Actualités" };

const GRADIENTS = [
  "linear-gradient(135deg,#3ea6ff,#7cc7ff)",
  "linear-gradient(135deg,#2f6bff,#7c5cff)",
  "linear-gradient(135deg,#0e9f6e,#2f6bff)",
  "linear-gradient(135deg,#7c5cff,#3ea6ff)",
];
const DOTS = "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)";

export default function ActualitesPage() {
  const articles = getArticles();
  return (
    <>
      <PageHero
        eyebrow="Actualités & Insights"
        title="Analyses, conseils et nouveautés"
        subtitle="Le regard de nos experts sur l'IA, la cybersécurité et la transformation numérique."
        scene="book"
        tint="blue"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Link
                key={a.slug}
                href={`/actualites/${a.slug}`}
                className="group block overflow-hidden rounded-2xl border border-line transition-all hover:shadow-lg"
              >
                <div
                  className="relative h-44 overflow-hidden"
                  style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                >
                  <span
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: DOTS, backgroundSize: "16px 16px" }}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-ink">
                    Article
                  </span>
                </div>
                <div className="p-6">
                  <p className="eyebrow text-muted">{a.date}</p>
                  <p className="mt-2 text-lg font-bold leading-snug">{a.titre}</p>
                  <p className="mt-2 text-sm text-muted">{a.resume}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
