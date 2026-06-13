export default function SectionHeading({
  kicker,
  title,
  subtitle,
  dark = false,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-10">
      <p className="text-xs font-bold uppercase tracking-widest text-accent">{kicker}</p>
      <h2
        className={`mt-2 text-3xl font-extrabold tracking-tight md:text-4xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-base ${dark ? "text-neutral-400" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
