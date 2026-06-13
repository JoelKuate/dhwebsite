import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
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
    titre: "Résultats",
    texte: "Chaque mission se mesure à son impact réel sur votre organisation.",
  },
];

export default function AProposPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-soft py-20 md:py-24">
        <div className="mesh opacity-50" />
        <Container className="relative">
          <p className="eyebrow text-accent">À propos</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl md:leading-[1.05]">
            Le cabinet de transformation numérique des organisations ambitieuses.
          </h1>
        </Container>
      </section>
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 leading-relaxed text-muted">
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
      <section className="bg-soft py-16">
        <Container>
          <h2 className="text-2xl font-extrabold">Nos valeurs</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {VALEURS.map((v) => (
              <div key={v.titre} className="rounded-lg border border-neutral-200 bg-white p-6">
                <p className="font-bold">{v.titre}</p>
                <p className="mt-2 text-sm text-muted">{v.texte}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/contact">Travailler avec nous</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
