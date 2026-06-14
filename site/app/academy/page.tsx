import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PageHero from "@/components/sections/PageHero";
import { SITE } from "@/data/site";

export const metadata = { title: "Academy" };

const CATALOGUE = [
  { theme: "Intelligence Artificielle", cours: "ChatGPT, Claude, Copilot, agents IA, prompt engineering" },
  { theme: "Data", cours: "SQL, Python, Databricks, Power BI" },
  { theme: "DevOps", cours: "Docker, Git, APIs" },
  { theme: "No-code", cours: "n8n, Bubble, Lovable" },
  { theme: "Marketing", cours: "SEO, IA marketing" },
  { theme: "Cybersécurité, UX/UI, transformation", cours: "Fondamentaux et cas pratiques" },
];

const FORMATS = [
  "Formations intra-entreprise et inter-entreprises",
  "Sessions en ligne (formats de 4 h, réservables)",
  "Conférences et keynotes",
  "Parcours certifiants",
];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital House Academy"
        title="L'adoption ne se décrète pas, elle se forme"
        subtitle="Formateur certifié, 600+ organisations accompagnées. Des parcours concrets, sur vos cas réels, du dirigeant à l'équipe."
        scene="learn"
      />

      <section className="py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Catalogue</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">Par thème</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CATALOGUE.map((c) => (
              <div key={c.theme} className="rounded-2xl border border-line p-6">
                <p className="font-display text-lg font-extrabold tracking-tight">{c.theme}</p>
                <p className="mt-2 text-sm text-muted">{c.cours}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-16 md:py-20">
        <Container>
          <p className="eyebrow text-accent">Formats</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FORMATS.map((f, i) => (
              <div key={f} className="rounded-2xl border border-line bg-white p-6">
                <span className="font-display text-2xl font-black text-accent/30">0{i + 1}</span>
                <p className="mt-2 text-[15px] font-semibold text-ink/85">{f}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-accent py-16 text-center">
        <Container>
          <h2 className="font-display text-3xl font-black tracking-tight text-white md:text-4xl">
            Réserver ma place
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">
            Sessions en ligne réservables, programmes sur mesure pour vos équipes. Parlons de vos
            objectifs de montée en compétence.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={SITE.rdvUrl} variant="white" arrow>
              Réserver ma place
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
