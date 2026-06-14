import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PageHero from "@/components/sections/PageHero";
import { SITE } from "@/data/site";

export const metadata = { title: "À propos & notre modèle" };

const METIERS = [
  { titre: "Conseil", texte: "Stratégie, gouvernance, architecture, conduite du changement." },
  { titre: "Intégration & revente", texte: "Déploiement des meilleures technologies, sans réinventer l'existant." },
  { titre: "Build sur mesure", texte: "Solutions, agents IA, automatisations et applications." },
  { titre: "Produits propriétaires", texte: "FormIA, Jurisis, Indibot, ia4africa — nos actifs technologiques." },
];

const TRAJECTOIRE = [
  "Le conseil et l'intégration génèrent la trésorerie.",
  "Les services managés génèrent le récurrent.",
  "Le récurrent finance la R&D.",
  "La R&D produit des actifs propriétaires.",
  "Les actifs renforcent le conseil.",
];

const VALEURS = [
  { titre: "Concret", texte: "On livre des systèmes qui tournent, pas des intentions." },
  { titre: "Souverain", texte: "On protège vos données et votre indépendance technologique." },
  { titre: "Durable", texte: "On construit pour durer, on forme vos équipes, on transfère la compétence." },
  { titre: "Honnête", texte: "Pas de survente. On ne réinvente pas ce qui existe déjà." },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos & notre modèle"
        title="Un cabinet hybride : conseil, intégration, build et produits"
        subtitle="Nous combinons quatre métiers que la plupart des acteurs séparent — adossés à une Academy et à des services managés."
        scene="ai"
      />

      {/* Les 4 métiers */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Le modèle</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Quatre métiers, une seule chaîne de valeur
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METIERS.map((m, i) => (
              <div key={m.titre} className="rounded-2xl border border-line p-6">
                <span className="font-display text-2xl font-black text-accent/30">0{i + 1}</span>
                <p className="mt-2 font-display text-lg font-extrabold tracking-tight">{m.titre}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trajectoire — boucle vertueuse */}
      <section className="relative overflow-hidden bg-[#070708] py-16 text-white md:py-20">
        <Container>
          <p className="eyebrow text-accent">La trajectoire</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Une boucle vertueuse
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {TRAJECTOIRE.map((t, i) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-display text-xl font-black text-accent">0{i + 1}</span>
                <p className="mt-2 text-sm text-neutral-300">{t}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Ambition 2035 */}
      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <p className="eyebrow text-accent">Ambition 2035</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
            Le premier groupe technologique de la Francophonie
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Devenir le groupe de référence en IA, data, automatisation, ERP, cloud, cybersécurité,
            formation, services managés et SaaS — de la stratégie à l&apos;exécution, jusqu&apos;à nos
            propres actifs, au service de tout l&apos;espace francophone.
          </p>
        </Container>
      </section>

      {/* Valeurs */}
      <section className="bg-soft py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Nos valeurs</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALEURS.map((v) => (
              <div key={v.titre} className="rounded-2xl border border-line bg-white p-6">
                <p className="font-display text-lg font-extrabold tracking-tight">{v.titre}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.texte}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partenaires technologiques */}
      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Partenaires technologiques</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {SITE.partenaires.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/contact" arrow>
              Travailler avec nous
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
