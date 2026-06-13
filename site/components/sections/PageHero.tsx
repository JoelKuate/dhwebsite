import Container from "@/components/ui/Container";
import HeroArt from "@/components/visuals/HeroArt";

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
  return (
    <section
      className={`relative overflow-hidden py-20 md:py-24 ${dark ? "bg-ink text-white" : "bg-soft"}`}
    >
      <div className={`mesh ${dark ? "opacity-40" : "opacity-50"}`} />
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow text-accent">{eyebrow}</p>
          <h1
            className={`mt-4 text-4xl font-black tracking-tight md:text-6xl md:leading-[1.04] ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? "text-neutral-400" : "text-muted"}`}>
              {subtitle}
            </p>
          )}
        </div>
        <HeroArt variant={variant} className="hidden w-full lg:block" />
      </Container>
    </section>
  );
}
