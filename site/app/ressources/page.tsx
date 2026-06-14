import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import { getArticles } from "@/lib/articles";

export const metadata = { title: "Ressources" };

const GRADIENTS = [
  "linear-gradient(135deg,#f03e2f,#fdb022)",
  "linear-gradient(135deg,#0c0c0d,#f03e2f)",
  "linear-gradient(135deg,#fdb022,#f03e2f)",
  "linear-gradient(135deg,#f03e2f,#0c0c0d)",
];
const DOTS = "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)";

export default function RessourcesPage() {
  const articles = getArticles();
  return (
    <>
      <PageHero
        eyebrow="Ressources"
        title="Analyses, études de cas et publications"
        subtitle="Notre regard sur la souveraineté, l'IA, les agents et la gouvernance — et nos réalisations."
        scene="book"
      />

      {/* Accès rapides */}
      <section className="py-12">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/realisations"
              className="group flex items-center justify-between rounded-2xl border border-line p-7 transition-all hover:border-ink/30 hover:shadow-md"
            >
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight">Études de cas</p>
                <p className="mt-1 text-sm text-muted">Nos réalisations, par secteur et par résultat.</p>
              </div>
              <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/produits/ia4africa"
              className="group flex items-center justify-between rounded-2xl border border-line p-7 transition-all hover:border-ink/30 hover:shadow-md"
            >
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight">Le livre — ia4africa</p>
                <p className="mt-1 text-sm text-muted">L&apos;ouvrage de référence sur l&apos;IA en Afrique.</p>
              </div>
              <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* Analyses */}
      <section className="pb-16 md:pb-20">
        <Container>
          <p className="eyebrow text-accent">Analyses</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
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
                    Analyse
                  </span>
                </div>
                <div className="p-6">
                  <p className="eyebrow text-muted">{a.date}</p>
                  <p className="mt-2 font-display text-lg font-bold leading-snug">{a.titre}</p>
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
