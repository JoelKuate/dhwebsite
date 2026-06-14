import Container from "@/components/ui/Container";
import SceneIllustration from "@/components/visuals/SceneIllustration";

type Scene = Parameters<typeof SceneIllustration>[0]["scene"];

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  scene = "ai",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  scene?: Scene;
  /** @deprecated conservé pour compat — n'a plus d'effet */
  tint?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white py-16 md:py-24">
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="eyebrow text-accent">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-ink md:text-6xl md:leading-[1.04]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{subtitle}</p>
          )}
        </div>
        <div className="hidden lg:block">
          <SceneIllustration scene={scene} className="w-full" />
        </div>
      </Container>
    </section>
  );
}
