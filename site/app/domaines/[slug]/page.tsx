import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroArt from "@/components/visuals/HeroArt";
import { domaines } from "@/data/domaines";
import { services } from "@/data/services";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return domaines.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = domaines.find((x) => x.slug === slug);
  return d ? { title: d.titre, description: d.accroche } : {};
}

export default async function DomainePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const domaine = domaines.find((d) => d.slug === slug);
  if (!domaine) notFound();

  const lies = services.filter((s) => domaine.servicesLies.includes(s.slug));

  return (
    <>
      <section className="relative overflow-hidden bg-soft py-20 md:py-24">
        <div className="mesh opacity-50" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-accent">Domaine d&apos;action</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl md:leading-[1.05]">
              {domaine.titre}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{domaine.accroche}</p>
          </div>
          <div className="relative hidden lg:block">
            <div className="glow relative overflow-hidden rounded-3xl bg-[#0b0b0d] p-8">
              <div className="grid-overlay rounded-3xl" />
              <HeroArt variant="accent" className="relative w-full" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-extrabold">Notre vision</h2>
          <p className="mt-4 leading-relaxed text-muted">{domaine.vision}</p>
          <div className="mt-10 grid grid-cols-2 gap-8">
            {domaine.chiffres.map((c) => (
              <div key={c.label}>
                <p className="text-3xl font-extrabold text-accent">{c.valeur}</p>
                <p className="mt-1 text-sm text-muted">{c.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16">
        <Container>
          <h2 className="text-2xl font-extrabold">Services liés</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {lies.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.categorie}/${s.slug}`}
                className="block rounded-lg border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <p className="font-bold">{s.titre}</p>
                <p className="mt-2 text-sm text-muted">{s.accroche}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Button href={SITE.rdvUrl}>Prendre rendez-vous</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
