import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";
import { produits } from "@/data/produits";

export function generateStaticParams() {
  return produits.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = produits.find((x) => x.slug === slug);
  return p ? { title: p.nom, description: p.accroche } : {};
}

export default async function ProduitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const produit = produits.find((p) => p.slug === slug);
  if (!produit) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[#0a1a30] py-20 text-white md:py-28">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow text-[#7cc7ff]">{produit.categorie}</p>
            <h1 className="mt-4 font-display text-5xl font-black tracking-tight md:text-7xl">
              {produit.nom}
            </h1>
            <p className="mt-4 max-w-xl text-xl font-semibold text-neutral-200">{produit.accroche}</p>
            <div className="mt-8">
              <Button href={produit.cta.href} arrow>
                {produit.cta.label}
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <SceneIllustration scene={produit.scene} tone="light" className="w-full" />
          </div>
        </Container>
      </section>

      {/* Problème → Solution */}
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 md:grid-cols-2">
          <div className="rounded-2xl border border-line p-8">
            <p className="eyebrow text-accent">Le problème</p>
            <p className="mt-3 leading-relaxed text-muted">{produit.probleme}</p>
          </div>
          <div className="rounded-2xl border border-accent/20 bg-accent/[0.04] p-8">
            <p className="eyebrow text-accent">Notre solution</p>
            <p className="mt-3 leading-relaxed text-ink/85">{produit.solution}</p>
          </div>
        </Container>
      </section>

      {/* Fonctionnalités */}
      <section className="bg-soft py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Fonctionnalités</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {produit.fonctionnalites.map((f) => (
              <div key={f.titre} className="rounded-2xl border border-line bg-white p-7">
                <p className="font-display text-lg font-extrabold tracking-tight">{f.titre}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pour qui */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Pour qui ?</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {produit.pour.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[#0b1d3a] py-16 text-center text-white">
        <Container>
          <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
            Découvrir {produit.nom}
          </h2>
          <div className="mt-6 flex justify-center">
            <Button href={produit.cta.href} arrow>
              {produit.cta.label}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
