import Link from "next/link";
import Hero from "@/components/home/Hero";
import CtaFinal from "@/components/home/CtaFinal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { domaines } from "@/data/domaines";
import { categories } from "@/data/services";
import { secteurs } from "@/data/secteurs";
import { solutions } from "@/data/solutions";
import { SITE } from "@/data/site";
import { getArticles } from "@/lib/articles";

export default function Home() {
  const articles = getArticles().slice(0, 3);

  return (
    <>
      <Hero />

      {/* Domaines d'action */}
      <section className="bg-soft py-20">
        <Container>
          <SectionHeading kicker="Domaines d'action" title="Cinq engagements pour votre réussite" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {domaines.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.06}>
                <Link
                  href={`/domaines/${d.slug}`}
                  className="block h-full rounded-lg border border-neutral-200 bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <p className="text-sm font-bold">{d.titre}</p>
                  <p className="mt-2 text-xs text-muted">{d.accroche}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-white py-20">
        <Container>
          <SectionHeading
            kicker="Services"
            title="Une offre complète, comme un grand cabinet"
            subtitle="Six familles de services couvrant tout le cycle de votre transformation numérique."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${c.slug}`}
                  className="block h-full rounded-lg border border-neutral-200 p-6 transition-shadow hover:shadow-md"
                >
                  <p className="font-bold">{c.titre}</p>
                  <p className="mt-2 text-sm text-muted">{c.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions — bande sombre */}
      <section className="bg-ink py-20">
        <Container>
          <SectionHeading kicker="Solutions" title="Nos produits phares" dark />
          <div className="grid gap-4 md:grid-cols-2">
            {solutions.map((s) => (
              <Reveal key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="block rounded-lg bg-neutral-900 p-7 transition-colors hover:bg-neutral-800"
                >
                  <p className="text-xl font-extrabold text-white">{s.nom}</p>
                  <p className="mt-2 text-sm text-neutral-400">{s.accroche}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Secteurs + chiffres */}
      <section className="bg-white py-20">
        <Container>
          <SectionHeading kicker="Secteurs" title="Nous parlons le langage de votre métier" />
          <div className="flex flex-wrap gap-3">
            {secteurs.map((s) => (
              <Link
                key={s.slug}
                href={`/secteurs/${s.slug}`}
                className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium hover:border-ink"
              >
                {s.titre}
              </Link>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {SITE.stats.map((st) => (
              <div key={st.label}>
                <p className="text-3xl font-extrabold text-accent">{st.valeur}</p>
                <p className="mt-1 text-sm text-muted">{st.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Actualités */}
      <section className="bg-soft py-20">
        <Container>
          <SectionHeading kicker="Actualités & Agenda" title="Nos dernières publications" />
          <div className="grid gap-4 md:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/actualites/${a.slug}`}
                className="block overflow-hidden rounded-lg border border-neutral-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="h-32 bg-gradient-to-br from-neutral-100 to-neutral-200" />
                <div className="p-5">
                  <p className="text-xs text-muted">{a.date}</p>
                  <p className="mt-1 font-bold">{a.titre}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaFinal />
    </>
  );
}
