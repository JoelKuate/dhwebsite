import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration, { SERVICE_SCENE } from "@/components/visuals/SceneIllustration";
import { categories, services } from "@/data/services";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return services.map((s) => ({ categorie: s.categorie, slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorie: string; slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.titre, description: s.accroche } : {};
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ categorie: string; slug: string }>;
}) {
  const { categorie, slug } = await params;
  const service = services.find((s) => s.slug === slug && s.categorie === categorie);
  if (!service) notFound();
  const cat = categories.find((c) => c.slug === categorie)!;

  return (
    <>
      <section className="relative overflow-hidden bg-soft py-20 md:py-24">
        <div className="mesh opacity-50" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-accent">
              <Link href={`/services/${cat.slug}`} className="hover:underline">
                {cat.titre}
              </Link>
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl md:leading-[1.05]">
              {service.titre}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{service.accroche}</p>
            <div className="mt-8">
              <Button href={SITE.rdvUrl} arrow>
                Prendre rendez-vous
              </Button>
            </div>
          </div>
          <div className="relative hidden overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-blue/10 to-violet/5 p-6 shadow-sm lg:block">
            <SceneIllustration scene={SERVICE_SCENE[service.slug]} className="w-full" />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <p className="text-lg leading-relaxed text-muted">{service.description}</p>
          <div className="hidden overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-soft to-white p-6 lg:block">
            <SceneIllustration scene={SERVICE_SCENE[service.slug]} className="w-full" />
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16">
        <Container>
          <h2 className="text-2xl font-extrabold">Ce que vous y gagnez</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {service.benefices.map((b) => (
              <div key={b.titre} className="rounded-lg border border-neutral-200 bg-white p-6">
                <p className="font-bold">{b.titre}</p>
                <p className="mt-2 text-sm text-muted">{b.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-extrabold">Notre méthode</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {service.etapes.map((e, i) => (
              <div key={e.titre} className="rounded-lg border border-neutral-200 p-6">
                <p className="text-2xl font-extrabold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 font-bold">{e.titre}</p>
                <p className="mt-1 text-sm text-muted">{e.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {service.faq.length > 0 && (
        <section className="bg-soft py-16">
          <Container className="max-w-3xl">
            <h2 className="text-2xl font-extrabold">Questions fréquentes</h2>
            <div className="mt-6 space-y-5">
              {service.faq.map((f) => (
                <div key={f.question}>
                  <p className="font-bold">{f.question}</p>
                  <p className="mt-1 text-sm text-muted">{f.reponse}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-ink py-14 text-center">
        <p className="text-2xl font-extrabold text-white">Parlons de votre projet.</p>
        <div className="mt-5">
          <Button href={SITE.rdvUrl}>Prendre rendez-vous</Button>
        </div>
      </section>
    </>
  );
}
