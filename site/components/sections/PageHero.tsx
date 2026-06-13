import Container from "@/components/ui/Container";
import HeroArt from "@/components/visuals/HeroArt";
import AuroraBackground from "@/components/visuals/AuroraBackground";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = "accent",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  variant?: "accent" | "blue" | "violet" | "green" | "ink";
  dark?: boolean;
}) {
  if (dark) {
    return (
      <section className="relative overflow-hidden bg-[#070708] py-20 text-white md:py-28">
        <AuroraBackground />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300">{subtitle}</p>
            )}
          </div>
          <div className="hidden lg:block">
            <HeroArt variant={variant} className="w-full" />
          </div>
        </Container>
      </section>
    );
  }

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
        {/* illustration sur panneau sombre lumineux pour le contraste */}
        <div className="relative hidden lg:block">
          <div className="glow relative overflow-hidden rounded-3xl bg-[#0b0b0d] p-8">
            <div className="grid-overlay rounded-3xl" />
            <HeroArt variant={variant} className="relative w-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}
