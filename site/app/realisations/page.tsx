import Container from "@/components/ui/Container";
import PageHero from "@/components/sections/PageHero";
import RealisationsGrid from "@/components/RealisationsGrid";

export const metadata = { title: "Réalisations" };

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Des projets, des résultats"
        subtitle="Un aperçu de nos accompagnements, du produit IA à l'installation Starlink."
        scene="chart"
        tint="green"
      />
      <section className="py-16 md:py-20">
        <Container>
          <RealisationsGrid />
        </Container>
      </section>
    </>
  );
}
