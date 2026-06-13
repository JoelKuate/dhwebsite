import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PageHero from "@/components/sections/PageHero";
import { SITE } from "@/data/site";

export const metadata = { title: "Agenda" };

const EVENEMENTS = [
  {
    date: "Chaque 1er mardi du mois",
    titre: "Session d'info — Découvrir l'IA générative",
    lieu: "En ligne",
    texte:
      "Une heure pour comprendre ce que l'IA peut (vraiment) apporter à votre organisation. Gratuit.",
  },
  {
    date: "Chaque 3e jeudi du mois",
    titre: "Atelier pratique — Prompting professionnel",
    lieu: "En ligne",
    texte: "Atelier hands-on : repartez avec des prompts opérationnels pour votre métier.",
  },
  {
    date: "Sur demande",
    titre: "Réseau d'apprentissage — Dirigeants & IA",
    lieu: "Présentiel",
    texte: "Échanges entre pairs sur les déploiements IA réels, animés par nos experts.",
  },
];

export default function AgendaPage() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Sessions d'info, ateliers et rencontres"
        subtitle="Inscrivez-vous via la prise de rendez-vous — nous vous confirmerons les prochaines dates."
        scene="learn"
        tint="violet"
      />
      <section className="py-16 md:py-20">
        <Container>
          <div className="space-y-4">
            {EVENEMENTS.map((e) => (
              <div
                key={e.titre}
                className="rounded-2xl border border-line p-6 transition-shadow hover:shadow-md md:flex md:items-center md:justify-between"
              >
                <div>
                  <p className="eyebrow text-accent">
                    {e.date} · {e.lieu}
                  </p>
                  <p className="mt-2 text-lg font-bold">{e.titre}</p>
                  <p className="mt-1 text-sm text-muted">{e.texte}</p>
                </div>
                <div className="mt-4 md:mt-0 md:pl-6">
                  <Button href={SITE.rdvUrl} variant="outline">
                    S&apos;inscrire
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
