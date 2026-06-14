import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import LogoCloud from "@/components/visuals/LogoCloud";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import { poles } from "@/data/poles";
import { secteurs } from "@/data/secteurs";
import { produits } from "@/data/produits";
import { SITE } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* ===== 1. HERO ===== */}
      <section className="relative overflow-hidden bg-[#0b1d3a] text-white">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative pt-24 pb-20 text-center md:pt-32">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-medium text-neutral-300 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Cabinet de conseil en IA · souverain · Europe–Afrique
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl font-display text-5xl font-black leading-[1.03] tracking-tight md:text-7xl">
              Le cabinet qui rend l&apos;IA{" "}
              <span className="bg-gradient-to-r from-accent via-[#7cc7ff] to-accent-warm bg-clip-text text-transparent">
                concrète, souveraine et durable
              </span>
              .
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
              {SITE.sousSlogan}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={SITE.rdvUrl} variant="primary" arrow>
                Parler de votre projet
              </Button>
              <Button href="/expertises" variant="outlineLight">
                Voir nos expertises
              </Button>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-sm text-neutral-400">
              600+ organisations accompagnées · partenaire des meilleures technologies · constructeur
              de ses propres solutions
            </p>
          </Reveal>
        </Container>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
      </section>

      {/* ===== 2. PREUVE ===== */}
      <section className="border-b border-line bg-white py-14">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {SITE.stats.map((st) => (
              <div key={st.label}>
                <p className="font-display text-4xl font-black tracking-tight text-accent">
                  {st.valeur}
                </p>
                <p className="mt-1 text-sm text-muted">{st.label}</p>
              </div>
            ))}
          </div>
        </Container>
        <div className="mt-12">
          <p className="mb-6 text-center text-xs uppercase tracking-widest text-neutral-400">
            Technologies maîtrisées
          </p>
          <LogoCloud />
        </div>
      </section>

      {/* ===== 3. LES 5 PÔLES ===== */}
      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading
            kicker="Nos expertises"
            title="Une chaîne de valeur, du conseil aux produits"
            subtitle="Conseiller, Construire, Opérer, Former, Investir — cinq pôles articulés, avec la souveraineté en couche transversale."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {poles.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05} className={i === 0 ? "lg:row-span-2" : ""}>
                <Link
                  href={`/expertises/${p.slug}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-lg ${
                    i === 0 ? "bg-ink text-white" : "bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between p-6 pb-0">
                    <span className={`eyebrow ${i === 0 ? "text-accent-warm" : "text-accent"}`}>
                      Pôle {p.numero} · {p.sous}
                    </span>
                  </div>
                  <div className="px-6 pt-3">
                    <p className="font-display text-2xl font-extrabold tracking-tight">{p.nom}</p>
                    <p className={`mt-2 text-sm ${i === 0 ? "text-neutral-400" : "text-muted"}`}>
                      {p.promesse}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <SceneIllustration
                      scene={p.scene}
                      tone={i === 0 ? "light" : "navy"}
                      className="h-32 w-full"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== 4. SOUVERAINETÉ ===== */}
      <section className="bg-soft py-20 md:py-24">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-accent/20 bg-accent/[0.04] p-8 md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-10 md:p-12">
            <div>
              <p className="eyebrow text-accent">Couche transversale</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Souverain par défaut
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                La souveraineté n&apos;oppose pas performance et indépendance : elle s&apos;organise.
                Architecture hybride, conformité AI Act, RGPD, NIS2 / CyFun, IA souveraine — chaque
                donnée au bon endroit, selon sa sensibilité.
              </p>
              <div className="mt-7">
                <Button href="/souverainete" variant="dark" arrow>
                  Demander un audit de souveraineté
                </Button>
              </div>
            </div>
            <div className="mt-8 hidden md:mt-0 md:block">
              <SceneIllustration scene="shield" className="w-full" />
            </div>
          </div>
        </Container>
      </section>

      {/* ===== 5. FRANCOPHONIE ===== */}
      <section className="relative overflow-hidden bg-[#0b1d3a] py-20 text-white md:py-24">
        <AuroraBackground />
        <TechBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-accent">La Francophonie</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              Un cabinet pour tout l&apos;espace francophone
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-300">
              Près de 400 millions de francophones, sur cinq continents — Europe, Afrique, Amériques,
              Caraïbes, Océan Indien. Là où les grands cabinets raisonnent par pays, nous adoptons la
              Francophonie comme marché : une même langue, des besoins convergents. Notre cœur
              opérationnel Europe–Afrique (Bruxelles, Douala) en est la base et la preuve.
            </p>
            <div className="mt-7">
              <Button href="/francophonie" variant="outlineLight">
                Notre vision francophone
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { v: "5", d: "continents francophones" },
              { v: "400M", d: "francophones, un même marché" },
              { v: "4ᵉ", d: "langue la plus parlée au monde" },
              { v: "2050", d: "jusqu'à 700M attendus" },
            ].map((c) => (
              <div key={c.v} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-display text-2xl font-black text-accent-warm">{c.v}</p>
                <p className="mt-1 text-sm text-neutral-400">{c.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== 6. SECTEURS ===== */}
      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading
            kicker="Secteurs"
            title="Une expertise par industrie"
            subtitle="Six secteurs où nous combinons enjeux métier, cas d'usage et technologies."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secteurs.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link
                  href={`/secteurs/${s.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line transition-all hover:border-ink/30 hover:shadow-lg"
                >
                  <div>
                    <SceneIllustration scene={s.scene} className="h-32 w-full" />
                  </div>
                  <div className="flex items-center justify-between p-6">
                    <span className="font-display text-lg font-bold">{s.titre}</span>
                    <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== 7. PRODUITS ===== */}
      <section className="bg-soft py-20 md:py-24">
        <Container>
          <SectionHeading
            kicker="Produits — Ventures"
            title="Nos propres actifs technologiques"
            subtitle="On conseille, on intègre, et on construit nos propres outils."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {produits.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  href={`/produits/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all hover:border-ink/30 hover:shadow-lg"
                >
                  <div>
                    <SceneIllustration scene={p.scene} className="h-28 w-full" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="eyebrow text-accent">{p.categorie}</span>
                    <p className="mt-2 font-display text-xl font-extrabold tracking-tight">{p.nom}</p>
                    <p className="mt-2 flex-1 text-sm text-muted">{p.accroche}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== 8. NOTRE MODÈLE ===== */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-accent">Notre modèle</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Un cabinet hybride, une boucle vertueuse
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Le conseil et l&apos;intégration génèrent la trésorerie. Les services managés génèrent
                le récurrent. Le récurrent finance la R&D. La R&D produit des actifs. Les actifs
                renforcent le conseil.
              </p>
              <div className="mt-7">
                <Button href="/a-propos" arrow>
                  Découvrir notre modèle
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { t: "Conseil", d: "Stratégie & gouvernance" },
                { t: "Intégration", d: "Les meilleures technos" },
                { t: "Build", d: "Agents & sur mesure" },
                { t: "Produits", d: "Nos actifs propres" },
              ].map((m) => (
                <div key={m.t} className="rounded-2xl border border-line p-6">
                  <p className="font-display text-lg font-extrabold tracking-tight">{m.t}</p>
                  <p className="mt-1 text-sm text-muted">{m.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ===== 9. CTA FINAL ===== */}
      <section className="relative overflow-hidden bg-accent py-20 text-center md:py-24">
        <div className="grain" />
        <Container className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-black tracking-tight text-white md:text-5xl">
            De la stratégie à l&apos;exécution, jusqu&apos;à vos propres actifs.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/85">
            Premier échange gratuit et sans engagement. Parlons de vos objectifs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={SITE.rdvUrl} variant="white" arrow>
              Parler de votre projet
            </Button>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              {SITE.email}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
