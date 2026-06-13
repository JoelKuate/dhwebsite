import Link from "next/link";
import { SITE } from "@/data/site";

const COLS = [
  {
    titre: "Cabinet",
    liens: [
      { label: "À propos", href: "/a-propos" },
      { label: "Réalisations", href: "/realisations" },
      { label: "Actualités", href: "/actualites" },
      { label: "Agenda", href: "/agenda" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    titre: "Expertise",
    liens: [
      { label: "Intelligence Artificielle", href: "/services/expertise/intelligence-artificielle" },
      { label: "Digitalisation & UX", href: "/services/expertise/digitalisation-ux" },
      { label: "Software & Développement", href: "/services/expertise/software-developpement" },
      { label: "Cybersécurité", href: "/services/expertise/cybersecurite-service" },
    ],
  },
  {
    titre: "Services",
    liens: [
      { label: "Formations", href: "/services/formations" },
      { label: "Données & Analyse", href: "/services/donnees-analyse" },
      { label: "Développement de marchés", href: "/services/developpement-de-marches" },
      { label: "Avantages partenaires", href: "/services/avantages" },
    ],
  },
  {
    titre: "Solutions",
    liens: [
      { label: "Jurisis", href: "/solutions/jurisis" },
      { label: "Indibot", href: "/solutions/indibot" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-neutral-400">
      <div className="mesh opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-14">
        {/* Bandeau CTA */}
        <div className="grid gap-6 border-b border-white/10 py-14 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              Prêt à passer au niveau supérieur ?
            </p>
            <p className="mt-2 max-w-md text-sm">
              Recevez nos analyses sur l&apos;IA et la transformation numérique, une fois par mois.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2 md:justify-self-end">
            <input
              type="email"
              required
              placeholder="vous@entreprise.com"
              aria-label="Adresse e-mail"
              className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d8341f]"
            >
              S&apos;abonner
            </button>
          </form>
        </div>

        {/* Colonnes */}
        <div className="grid gap-10 py-14 md:grid-cols-5">
          <div className="md:col-span-1">
            <p className="text-lg font-extrabold text-white">
              Digital House<span className="text-accent">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Cabinet de transformation numérique. {SITE.slogan}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.linkedin}
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/40 hover:text-white"
              >
                in
              </a>
              <a
                href={SITE.facebook}
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/40 hover:text-white"
              >
                f
              </a>
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.titre}>
              <p className="text-sm font-semibold text-white">{col.titre}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.liens.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Digital House. Tous droits réservés.</span>
          <div className="flex gap-5">
            <a href={`mailto:${SITE.email}`} className="hover:text-white">
              {SITE.email}
            </a>
            <Link href="/contact" className="hover:text-white">
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
