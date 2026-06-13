import Container from "@/components/ui/Container";
import SceneIllustration from "@/components/visuals/SceneIllustration";

type Scene = Parameters<typeof SceneIllustration>[0]["scene"];

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  scene = "ai",
  tint = "accent",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  scene?: Scene;
  tint?: "accent" | "blue" | "violet" | "green";
}) {
  const tints: Record<string, string> = {
    accent: "from-accent/10 to-accent-warm/5",
    blue: "from-blue/10 to-violet/5",
    violet: "from-violet/10 to-accent/5",
    green: "from-[#0e9f6e]/10 to-blue/5",
  };
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-soft to-white py-16 md:py-24">
      <div className="mesh opacity-40" />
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
        <div
          className={`relative hidden overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${tints[tint]} p-6 shadow-sm lg:block`}
        >
          <SceneIllustration scene={scene} className="w-full" />
        </div>
      </Container>
    </section>
  );
}
