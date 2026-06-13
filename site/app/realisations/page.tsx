import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import RealisationsGrid from "@/components/RealisationsGrid";

export const metadata = { title: "Réalisations" };

export default function RealisationsPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          kicker="Réalisations"
          title="Des projets, des résultats"
          subtitle="Un aperçu de nos accompagnements, du produit IA à l'installation Starlink."
        />
        <RealisationsGrid />
      </Container>
    </section>
  );
}
