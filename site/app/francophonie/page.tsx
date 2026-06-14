import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Francophonie",
  description:
    "Un cabinet conçu pour un espace de 400 millions de francophones, avec un cœur opérationnel Europe–Afrique (Bruxelles, Douala).",
};

const GEO = [
  {
    zone: "Europe francophone",
    detail: "Belgique, France, Suisse, Luxembourg",
    offre: "Conseil, intégration, souveraineté, conformité AI Act / RGPD / NIS2.",
  },
  {
    zone: "Afrique francophone",
    detail: "Maghreb, Afrique subsaharienne",
    offre: "Transfert de compétences, formation certifiante, souveraineté des données, tarification dédiée.",
  },
  {
    zone: "Amériques francophones",
    detail: "Québec, Canada, et relais",
    offre: "Partenariats, formation à distance, produits SaaS distribuables partout en français.",
  },
];

export default function FrancophoniePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0a1a30] py-20 text-white md:py-28">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-[#7cc7ff]">La Francophonie</p>
            <h1 className="mt-4 font-display text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04]">
              Un cabinet pour toute la Francophonie
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300">
              Le français est la 4ᵉ langue la plus parlée au monde — près de 400 millions de
              locuteurs, et jusqu&apos;à 700 millions attendus en 2050. Là où les grands cabinets
              raisonnent par pays et où les acteurs locaux restent enfermés dans une région, nous
              adoptons la Francophonie comme marché : une même langue, des besoins convergents.
            </p>
            <div className="mt-8">
              <Button href={SITE.rdvUrl} arrow>
                Parler de votre projet
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <SceneIllustration scene="signal" tone="light" className="w-full" />
          </div>
        </Container>
      </section>

      {/* Cinq continents */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Un espace, cinq continents</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            La Francophonie ne s&apos;arrête pas à une région
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { z: "Europe", d: "Belgique, France, Suisse, Luxembourg" },
              { z: "Afrique", d: "Maghreb, Afrique subsaharienne" },
              { z: "Amériques", d: "Québec, Canada francophone" },
              { z: "Caraïbes", d: "Haïti, Antilles" },
              { z: "Océan Indien", d: "et autres relais francophones" },
            ].map((c) => (
              <div key={c.z} className="rounded-2xl border border-line p-6">
                <p className="font-display text-lg font-extrabold tracking-tight">{c.z}</p>
                <p className="mt-1 text-sm text-muted">{c.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cœur opérationnel */}
      <section className="relative overflow-hidden bg-[#0b1d3a] py-16 text-white md:py-20">
        <Container>
          <p className="eyebrow text-accent">Le cœur opérationnel</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Europe–Afrique : la base et la preuve
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-300">
            La vision est francophone ; l&apos;ancrage est réel. Nous opérons depuis Bruxelles
            (Europe) et Douala (Afrique), avec un réseau institutionnel établi. Cet axe articule
            l&apos;exigence réglementaire européenne avec la croissance numérique de l&apos;Afrique
            francophone — là où vivront la majorité des francophones de demain.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <p className="font-display text-xl font-extrabold">Bruxelles</p>
              <p className="mt-1 text-sm text-neutral-400">
                Europe — conseil, souveraineté, conformité. {SITE.adresse}.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <p className="font-display text-xl font-extrabold">Douala</p>
              <p className="mt-1 text-sm text-neutral-400">
                Afrique — transfert de compétences et ancrage opérationnel (via MS JOYCE SARL).
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Actifs */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Nos actifs francophones</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {["ia4africa.org", "Ouvrage de référence IA en Afrique", "CAURIS DIGITAL", "Réseau institutionnel"].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </Container>
      </section>

      {/* Offre par géographie */}
      <section className="bg-soft py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Une marque, une langue, une méthode</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Déployées selon chaque territoire
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {GEO.map((g) => (
              <div key={g.zone} className="rounded-2xl border border-line bg-white p-7">
                <p className="font-display text-lg font-extrabold tracking-tight">{g.zone}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-accent">{g.detail}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{g.offre}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
