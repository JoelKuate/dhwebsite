import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { solutions } from "@/data/solutions";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return s ? { title: s.nom, description: s.accroche } : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-ink py-24 text-center md:py-28">
        <div className="mesh opacity-40" />
        <Container className="relative">
          <p className="eyebrow text-accent">Solution</p>
          <h1 className="mt-5 text-5xl font-black tracking-tight text-white md:text-7xl">
            {solution.nom}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-neutral-400">{solution.accroche}</p>
          <div className="mt-8 flex justify-center">
            <Button href={solution.cta.href} arrow>
              {solution.cta.label}
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-3xl">
          <p className="text-lg leading-relaxed text-muted">{solution.description}</p>
        </Container>
      </section>

      <section className="bg-soft py-16">
        <Container>
          <h2 className="text-2xl font-extrabold">Fonctionnalités</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {solution.fonctionnalites.map((f) => (
              <div key={f.titre} className="rounded-lg border border-neutral-200 bg-white p-6">
                <p className="font-bold">{f.titre}</p>
                <p className="mt-2 text-sm text-muted">{f.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-center text-2xl font-extrabold">Tarification</h2>
          <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-2">
            {solution.tarification.map((t) => (
              <div key={t.plan} className="rounded-lg border border-neutral-200 p-7 text-center">
                <p className="font-bold">{t.plan}</p>
                <p className="mt-2 text-3xl font-extrabold text-accent">{t.prix}</p>
                <ul className="mt-4 space-y-1 text-sm text-muted">
                  {t.inclus.map((i) => (
                    <li key={i}>✓ {i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href={solution.cta.href} variant="dark">
              {solution.cta.label}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
