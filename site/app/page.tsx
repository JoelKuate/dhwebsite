import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import LogoCloud from "@/components/visuals/LogoCloud";
import BrowserFrame from "@/components/visuals/BrowserFrame";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import MockDashboard from "@/components/visuals/MockDashboard";
import MockChat from "@/components/visuals/MockChat";
import MockCode from "@/components/visuals/MockCode";
import FeatureRow from "@/components/sections/FeatureRow";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import Testimonials from "@/components/sections/Testimonials";
import { domaines } from "@/data/domaines";
import { secteurs } from "@/data/secteurs";
import { solutions } from "@/data/solutions";
import { SITE } from "@/data/site";
import { getArticles } from "@/lib/articles";

const GRADIENTS = [
  "linear-gradient(135deg,#f03e2f,#fdb022)",
  "linear-gradient(135deg,#2f6bff,#7c5cff)",
  "linear-gradient(135deg,#0c0c0d,#3a3a3f)",
  "linear-gradient(135deg,#7c5cff,#f03e2f)",
  "linear-gradient(135deg,#0e9f6e,#2f6bff)",
  "linear-gradient(135deg,#fdb022,#f03e2f)",
];

const DOTS =
  "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)";

export default function Home() {
  const articles = getArticles().slice(0, 3);

  return (
    <>
      {/* ===== HERO (sombre + aurora animée) ===== */}
      <section className="relative overflow-hidden bg-[#070708] text-white">
        <AuroraBackground />
        <Container className="relative pt-24 pb-16 text-center md:pt-32">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-medium text-neutral-300 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Cabinet de transformation numérique
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">
              Embrasser la technologie.
              <br />
              Embrasser l&apos;
              <span className="bg-gradient-to-r from-accent via-[#ff7a45] to-accent-warm bg-clip-text text-transparent">
                ambition
              </span>
              .
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-300">
              {SITE.sousSlogan}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={SITE.rdvUrl} variant="primary" arrow>
                Prendre rendez-vous
              </Button>
              <Button href="/services" variant="outlineLight">
                Découvrir nos services
              </Button>
            </div>
          </Reveal>

          {/* Visuel produit flottant */}
          <Reveal delay={0.15}>
            <div className="relative mx-auto mt-16 max-w-4xl">
              <div className="glow rounded-2xl">
                <BrowserFrame url="app.digitalhouse.io/insights">
                  <MockDashboard />
                </BrowserFrame>
              </div>
              {/* petites cartes flottantes */}
              <div className="float absolute -left-4 top-16 hidden rounded-xl border border-line bg-white px-3 py-2 text-left shadow-xl md:block">
                <div className="eyebrow text-accent">Cyber</div>
                <div className="text-sm font-bold text-ink">0 incident</div>
              </div>
              <div className="float absolute -right-4 bottom-12 hidden rounded-xl border border-line bg-white px-3 py-2 text-left shadow-xl md:block">
                <div className="eyebrow text-blue">Formation</div>
                <div className="text-sm font-bold text-ink">98 % satisfaits</div>
              </div>
            </div>
          </Reveal>
        </Container>
        {/* fondu vers le contenu */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
      </section>

      {/* ===== LOGO CLOUD ===== */}
      <section className="border-y border-line bg-white py-10">
        <Container>
          <p className="mb-6 text-center text-xs uppercase tracking-widest text-neutral-400">
            Ils nous font confiance
          </p>
        </Container>
        <LogoCloud />
      </section>

      {/* ===== DOMAINES (bento) ===== */}
      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading
            kicker="Domaines d'action"
            title="Cinq engagements pour votre réussite"
            subtitle="Une vision claire de la transformation numérique, déclinée en domaines d'action concrets."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domaines.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.05} className={i === 0 ? "lg:row-span-2" : ""}>
                <Link
                  href={`/domaines/${d.slug}`}
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-line p-6 transition-all hover:border-ink/30 hover:shadow-lg ${
                    i === 0 ? "bg-ink text-white" : "bg-white"
                  }`}
                >
                  <div>
                    <span
                      className={`eyebrow ${i === 0 ? "text-accent-warm" : "text-accent"}`}
                    >
                      0{i + 1}
                    </span>
                    <p className={`mt-3 text-xl font-extrabold tracking-tight ${i === 0 ? "md:text-3xl" : ""}`}>
                      {d.titre}
                    </p>
                    <p className={`mt-2 text-sm ${i === 0 ? "text-neutral-400" : "text-muted"}`}>
                      {d.accroche}
                    </p>
                  </div>
                  <span
                    className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${
                      i === 0 ? "text-white" : "text-ink"
                    }`}
                  >
                    En savoir plus
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== FEATURE ROWS ===== */}
      <div className="border-t border-line">
        <FeatureRow
          eyebrow="Intelligence Artificielle"
          title="L'IA qui travaille pour vous, pas l'inverse"
          text="Nous concevons des assistants et automatisations sur mesure, déployés sur vos données et intégrés à vos outils. Résultat : du temps libéré et des décisions mieux informées."
          bullets={[
            "Automatisation des tâches répétitives",
            "Assistants métiers entraînés sur vos contenus",
            "Gouvernance et formation des équipes incluses",
          ]}
          visual={
            <BrowserFrame url="app.digitalhouse.io/ia">
              <MockDashboard />
            </BrowserFrame>
          }
          ctaHref="/services/expertise/intelligence-artificielle"
          ctaLabel="Explorer l'expertise IA"
        />
      </div>

      <div className="bg-soft">
        <FeatureRow
          reversed
          eyebrow="LegalTech · Jurisis"
          title="Des réponses juridiques sourcées, en quelques secondes"
          text="Jurisis, notre IA juridique, accélère la recherche et la production documentaire des professionnels du droit — avec des citations systématiques et une confidentialité totale."
          bullets={[
            "Réponses citant systématiquement leurs sources",
            "Langage naturel, sans syntaxe particulière",
            "Architecture pensée pour la confidentialité",
          ]}
          visual={
            <BrowserFrame url="jurisis.digitalhouse.io">
              <MockChat />
            </BrowserFrame>
          }
          ctaHref="/solutions/jurisis"
          ctaLabel="Découvrir Jurisis"
        />
      </div>

      <div className="border-t border-line">
        <FeatureRow
          eyebrow="Software & Développement"
          title="Des sites et applications taillés pour la performance"
          text="Sites vitrines, e-commerce, applications métiers : un code moderne et maintenable, des performances et un référencement au rendez-vous dès la conception."
          bullets={[
            "Technologies modernes (Next.js, React)",
            "SEO et performance natifs",
            "Une base évolutive qui grandit avec vous",
          ]}
          visual={
            <BrowserFrame url="code.digitalhouse.io">
              <MockCode />
            </BrowserFrame>
          }
          ctaHref="/services/expertise/software-developpement"
          ctaLabel="Voir le service"
        />
      </div>

      {/* ===== MÉTHODE ===== */}
      <div className="border-t border-line">
        <Process />
      </div>

      {/* ===== STATS ===== */}
      <section className="relative overflow-hidden bg-ink py-20 text-white">
        <div className="mesh opacity-40" />
        <Container className="relative">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {SITE.stats.map((st) => (
              <Reveal key={st.label}>
                <p className="text-4xl font-black tracking-tight text-accent-warm md:text-5xl">
                  {st.valeur}
                </p>
                <p className="mt-2 text-sm text-neutral-400">{st.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== SOLUTIONS (sombre) ===== */}
      <section className="relative overflow-hidden bg-[#070708] py-20 text-white md:py-24">
        <AuroraBackground />
        <Container className="relative">
          <SectionHeading
            kicker="Solutions"
            title="Nos produits phares"
            subtitle="Deux solutions propriétaires nées de notre pratique de terrain."
            dark
          />
          <div className="grid gap-5 md:grid-cols-2">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <div
                    className="absolute right-0 top-0 h-40 w-40 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
                    style={{
                      background: i === 0 ? "var(--color-accent)" : "var(--color-blue)",
                    }}
                  />
                  <div className="relative">
                    <span className="eyebrow text-accent">
                      {i === 0 ? "IA juridique" : "Productivité"}
                    </span>
                    <p className="mt-3 text-3xl font-black tracking-tight">{s.nom}</p>
                    <p className="mt-3 max-w-sm text-neutral-400">{s.accroche}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                      {s.cta.label}
                      <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== SECTEURS (avec images) ===== */}
      <section className="bg-soft py-20 md:py-24">
        <Container>
          <SectionHeading
            kicker="Secteurs"
            title="Nous parlons le langage de votre métier"
            subtitle="Six secteurs où nous cumulons réalisations et expertise."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secteurs.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link
                  href={`/secteurs/${s.slug}`}
                  className="group relative block h-44 overflow-hidden rounded-2xl"
                  style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                >
                  <span
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: DOTS, backgroundSize: "16px 16px" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                    <span className="text-lg font-bold text-white drop-shadow-sm">{s.titre}</span>
                    <span className="text-white transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== TÉMOIGNAGES ===== */}
      <Testimonials />

      {/* ===== ACTUALITÉS (avec images) ===== */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="flex items-end justify-between">
            <SectionHeading kicker="Actualités" title="Nos dernières publications" />
            <Link
              href="/actualites"
              className="mb-10 hidden items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent md:inline-flex"
            >
              Tout voir <span>→</span>
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.06}>
                <Link
                  href={`/actualites/${a.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-line transition-all hover:shadow-lg"
                >
                  <div
                    className="relative h-44 overflow-hidden"
                    style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                  >
                    <span
                      className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: DOTS, backgroundSize: "16px 16px" }}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-ink">
                      Article
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="eyebrow text-muted">{a.date}</p>
                    <p className="mt-2 text-lg font-bold leading-snug">{a.titre}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{a.resume}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== FAQ ===== */}
      <Faq />

      {/* ===== CTA FINAL ===== */}
      <section className="relative overflow-hidden bg-accent py-20 text-center md:py-24">
        <div className="grain" />
        <Container className="relative">
          <h2 className="mx-auto max-w-2xl text-4xl font-black tracking-tight text-white md:text-5xl">
            Prêt à transformer votre organisation ?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/85">
            Premier échange gratuit et sans engagement. Parlons de vos objectifs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={SITE.rdvUrl} variant="white" arrow>
              Prendre rendez-vous
            </Button>
            <Button href="/realisations" variant="ghost">
              <span className="text-white">Voir nos réalisations</span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
