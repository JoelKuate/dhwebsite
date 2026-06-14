import Link from "next/link";
import { SITE } from "@/data/site";

const COLS = [
  {
    titre: "Expertises",
    liens: [
      { label: "Conseiller — Advisory", href: "/expertises/conseiller" },
      { label: "Construire — Build & Integrate", href: "/expertises/construire" },
      { label: "Opérer — Managed Services", href: "/expertises/operer" },
      { label: "Former — Academy", href: "/expertises/former" },
      { label: "Investir — Ventures", href: "/expertises/investir" },
    ],
  },
  {
    titre: "Cabinet",
    liens: [
      { label: "Souveraineté", href: "/souverainete" },
      { label: "Francophonie", href: "/francophonie" },
      { label: "Secteurs", href: "/secteurs" },
      { label: "À propos & modèle", href: "/a-propos" },
      { label: "Ressources", href: "/ressources" },
    ],
  },
  {
    titre: "Produits & Academy",
    liens: [
      { label: "FormIA", href: "/produits/formia" },
      { label: "Jurisis", href: "/produits/jurisis" },
      { label: "Indibot", href: "/produits/indibot" },
      { label: "ia4africa.org", href: "/produits/ia4africa" },
      { label: "Academy", href: "/academy" },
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
            <p className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              Parlons de votre projet.
            </p>
            <p className="mt-2 max-w-md text-sm">
              De la stratégie à l&apos;exécution, jusqu&apos;à vos propres actifs. Premier échange
              gratuit et sans engagement.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              href={SITE.rdvUrl}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d8341f]"
            >
              Parler de votre projet
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        {/* Colonnes */}
        <div className="grid gap-10 py-14 md:grid-cols-4">
          <div>
            <p className="font-display text-lg font-extrabold text-white">
              Digital House<span className="text-accent">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed">{SITE.slogan}</p>
            <p className="mt-4 text-xs leading-relaxed text-neutral-500">
              {SITE.adresse}
              <br />
              TVA {SITE.tva}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.linkedin}
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/40 hover:text-white"
              >
                in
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
          <span>© {new Date().getFullYear()} Digital House Company. Tous droits réservés.</span>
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
