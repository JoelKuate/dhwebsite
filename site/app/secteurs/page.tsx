import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import { secteurs } from "@/data/secteurs";

export const metadata = { title: "Secteurs" };

const GRADIENTS = [
  "linear-gradient(135deg,#f03e2f,#fdb022)",
  "linear-gradient(135deg,#2f6bff,#7c5cff)",
  "linear-gradient(135deg,#0c0c0d,#3a3a3f)",
  "linear-gradient(135deg,#7c5cff,#f03e2f)",
  "linear-gradient(135deg,#0e9f6e,#2f6bff)",
  "linear-gradient(135deg,#fdb022,#f03e2f)",
];
const DOTS = "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)";

export default function SecteursPage() {
  return (
    <>
      <PageHero
        eyebrow="Secteurs"
        title="Nous parlons le langage de votre métier"
        subtitle="Six secteurs où nous cumulons réalisations, méthode et expertise."
        variant="violet"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {secteurs.map((s, i) => (
              <Link
                key={s.slug}
                href={`/secteurs/${s.slug}`}
                className="group overflow-hidden rounded-2xl border border-line transition-all hover:shadow-lg"
              >
                <div
                  className="relative h-32 overflow-hidden"
                  style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                >
                  <span
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: DOTS, backgroundSize: "16px 16px" }}
                  />
                  <span className="absolute bottom-4 left-5 text-lg font-bold text-white drop-shadow-sm">
                    {s.titre}
                  </span>
                </div>
                <div className="p-5">
                  <p className="line-clamp-3 text-sm text-muted">{s.enjeux}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Découvrir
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
