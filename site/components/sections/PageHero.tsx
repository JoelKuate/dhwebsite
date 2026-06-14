import Container from "@/components/ui/Container";
import SceneIllustration from "@/components/visuals/SceneIllustration";
import AuroraBackground from "@/components/visuals/AuroraBackground";
import TechBackground from "@/components/visuals/TechBackground";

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
    <section className="relative overflow-hidden bg-[#0a1a30] py-20 text-white md:py-28">
      <AuroraBackground />
      <TechBackground />
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="eyebrow text-[#7cc7ff]">{eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300">{subtitle}</p>
          )}
        </div>
        <div className="hidden lg:block">
          <SceneIllustration scene={scene} tone="light" className="w-full" />
        </div>
      </Container>
    </section>
  );
}
