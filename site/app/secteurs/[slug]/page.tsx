import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";
import { secteurs } from "@/data/secteurs";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return secteurs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = secteurs.find((x) => x.slug === slug);
  return s ? { title: `Secteur ${s.titre}` } : {};
}

export default async function SecteurPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const secteur = secteurs.find((s) => s.slug === slug);
  if (!secteur) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[#0a1a30] py-20 text-white md:py-28">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow text-[#7cc7ff]">Secteur</p>
            <h1 className="mt-4 font-display text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04]">
              {secteur.titre}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300">{secteur.enjeux}</p>
            <div className="mt-8">
              <Button href={SITE.rdvUrl} arrow>
                Parler de votre projet
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <SceneIllustration scene={secteur.scene} tone="light" className="w-full" />
          </div>
        </Container>
      </section>

      {/* Cas d'usage */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Cas d&apos;usage</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Ce que nous mettons en place</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {secteur.casUsage.map((c, i) => (
              <div key={c} className="rounded-2xl border border-line p-6">
                <span className="text-2xl font-black text-accent/30">0{i + 1}</span>
                <p className="mt-2 text-[15px] font-semibold text-ink/85">{c}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Technologies */}
      <section className="bg-soft py-14">
        <Container>
          <p className="eyebrow text-accent">Technologies</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {secteur.technologies.map((t) => (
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
          <h2 className="text-2xl font-black tracking-tight md:text-3xl">
            Un projet dans le secteur {secteur.titre.toLowerCase()} ?
          </h2>
          <div className="mt-6 flex justify-center">
            <Button href={SITE.rdvUrl} arrow>
              Parler de votre projet
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
