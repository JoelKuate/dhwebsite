import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PageHero from "@/components/sections/PageHero";
import EngagementModels from "@/components/sections/EngagementModels";
import { SITE } from "@/data/site";

export const metadata = { title: "À propos" };

const VALEURS = [
  {
    titre: "Exigence",
    texte: "Nous visons la qualité des plus grands cabinets, avec l'agilité d'une équipe resserrée.",
  },
  {
    titre: "Pédagogie",
    texte: "Pas de jargon : nous transférons la compétence autant que nous livrons des solutions.",
  },
  {
    titre: "Indépendance",
    texte: "Nos recommandations servent votre intérêt, jamais la vente d'une techno particulière.",
  },
  {
    titre: "Résultats",
    texte: "Chaque mission se mesure à son impact réel, concret et durable, sur votre organisation.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Le cabinet de transformation numérique des organisations ambitieuses"
        subtitle="Conseil, réalisation et formation : nous couvrons l'ensemble du cycle numérique, avec l'exigence d'un grand cabinet et la proximité d'un partenaire."
        scene="ai"
        tint="accent"
      />

      <section className="py-16 md:py-20">
        <Container className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Digital House est né d&apos;une conviction : la transformation numérique ne devrait pas
            être réservée aux grands groupes. Entreprises, indépendants, associations et institutions
            méritent le même niveau d&apos;exigence — dans le conseil, la réalisation et la formation.
          </p>
          <p>
            De l&apos;intelligence artificielle à la connectivité Starlink, de l&apos;audit de code à
            la formation des équipes, nous couvrons l&apos;ensemble du cycle numérique. Nos solutions
            propriétaires, Jurisis et Indibot, sont nées de cette pratique de terrain.
          </p>
          <p>
            Notre ambition : {SITE.slogan.toLowerCase()} Devenir le cabinet de référence qui fait
            franchir à chaque organisation son prochain palier technologique.
          </p>
        </Container>
      </section>

      {/* Chiffres */}
      <section className="relative overflow-hidden bg-ink py-16 text-white">
        <div className="mesh opacity-40" />
        <Container className="relative">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {SITE.stats.map((st) => (
              <div key={st.label}>
                <p className="text-4xl font-black tracking-tight text-accent-warm md:text-5xl">
                  {st.valeur}
                </p>
                <p className="mt-2 text-sm text-neutral-400">{st.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Valeurs */}
      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-tight">Nos valeurs</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALEURS.map((v) => (
              <div key={v.titre} className="rounded-2xl border border-line bg-white p-6">
                <p className="text-lg font-extrabold tracking-tight">{v.titre}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <EngagementModels />

      <section className="bg-accent py-16 text-center">
        <Container>
          <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">
            Travaillons ensemble
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">
            Un premier échange gratuit pour comprendre vos enjeux et tracer la route.
          </p>
          <div className="mt-7 flex justify-center">
            <Button href={SITE.rdvUrl} variant="white" arrow>
              Prendre rendez-vous
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
