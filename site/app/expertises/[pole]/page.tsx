import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";
import { poles } from "@/data/poles";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return poles.map((p) => ({ pole: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pole: string }> }) {
  const { pole } = await params;
  const p = poles.find((x) => x.slug === pole);
  return p ? { title: `${p.nom} — ${p.sous}`, description: p.promesse } : {};
}

export default async function PolePage({ params }: { params: Promise<{ pole: string }> }) {
  const { pole } = await params;
  const p = poles.find((x) => x.slug === pole);
  if (!p) notFound();

  const idx = poles.findIndex((x) => x.slug === pole);
  const suivant = poles[(idx + 1) % poles.length];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0a1a30] py-20 text-white md:py-28">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow text-[#7cc7ff]">
              Pôle {p.numero} · {p.sous}
            </p>
            <h1 className="mt-4 font-display text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04]">
              {p.nom}
            </h1>
            <p className="mt-5 max-w-xl text-xl font-semibold text-neutral-100">{p.promesse}</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-neutral-300">{p.description}</p>
            <div className="mt-8">
              <Button href={SITE.rdvUrl} arrow>
                Parler de votre projet
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <SceneIllustration scene={p.scene} tone="light" className="w-full" />
          </div>
        </Container>
      </section>

      {/* Practices */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Ce que nous faisons</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">Nos practices</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {p.practices.map((pr) => (
              <div key={pr.titre} className="rounded-2xl border border-line p-7">
                <p className="font-display text-lg font-extrabold tracking-tight">{pr.titre}</p>
                <ul className="mt-4 space-y-2.5">
                  {pr.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px]">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                      <span className="text-ink/85">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Technologies */}
      <section className="bg-soft py-14">
        <Container>
          <p className="eyebrow text-accent">Technologies & cadres</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {p.technologies.map((t) => (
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

      {/* Formats de mission */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Formats de mission</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Comment nous intervenons
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.formats.map((f, i) => (
              <div key={f} className="rounded-2xl border border-line p-6">
                <span className="font-display text-2xl font-black text-accent/30">0{i + 1}</span>
                <p className="mt-2 text-[15px] font-semibold text-ink/85">{f}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA + pôle suivant */}
      <section className="relative overflow-hidden bg-[#0b1d3a] py-16 text-white">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
            Un projet pour le pôle {p.nom} ?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={SITE.rdvUrl} arrow>
              Parler de votre projet
            </Button>
            <Link
              href={`/expertises/${suivant.slug}`}
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Pôle suivant : {suivant.nom} →
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
