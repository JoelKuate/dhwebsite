import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration, {
  SECTEUR_SCENE,
  SERVICE_SCENE,
} from "@/components/visuals/SceneIllustration";
import { secteurs } from "@/data/secteurs";
import { services } from "@/data/services";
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

  const pertinents = services.filter((s) => secteur.servicesPertinents.includes(s.slug));

  return (
    <>
      <section className="relative overflow-hidden bg-soft py-20 md:py-24">
        <div className="mesh opacity-50" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow text-accent">Secteur</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl md:leading-[1.05]">
              {secteur.titre}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{secteur.enjeux}</p>
          </div>
          <div className="relative hidden overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-violet/10 to-accent/5 p-6 shadow-sm lg:block">
            <SceneIllustration scene={SECTEUR_SCENE[secteur.slug]} className="w-full" />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-extrabold">Nos services pour ce secteur</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {pertinents.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.categorie}/${s.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-md"
              >
                <div className="bg-gradient-to-br from-soft to-white">
                  <SceneIllustration scene={SERVICE_SCENE[s.slug]} className="h-32 w-full" />
                </div>
                <div className="p-6">
                  <p className="font-extrabold tracking-tight">{s.titre}</p>
                  <p className="mt-2 text-sm text-muted">{s.accroche}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16">
        <Container className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Étude de cas</p>
          <h2 className="mt-2 text-2xl font-extrabold">{secteur.etudeDeCas.titre}</h2>
          <p className="mt-3 leading-relaxed text-muted">{secteur.etudeDeCas.texte}</p>
          <blockquote className="mt-8 border-l-4 border-accent pl-5">
            <p className="text-lg font-medium italic">« {secteur.temoignage.citation} »</p>
            <p className="mt-2 text-sm text-muted">— {secteur.temoignage.auteur}</p>
          </blockquote>
          <div className="mt-8">
            <Button href={SITE.rdvUrl}>Discuter de votre projet</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
