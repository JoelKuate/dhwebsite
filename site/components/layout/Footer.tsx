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
    titre: "Services",
    liens: [
      { label: "Expertise", href: "/services/expertise" },
      { label: "Formations", href: "/services/formations" },
      { label: "Données & Analyse", href: "/services/donnees-analyse" },
      { label: "Avantages", href: "/services/avantages" },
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
    <footer className="bg-ink text-neutral-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div>
          <p className="text-lg font-extrabold text-white">
            Digital House<span className="text-accent">.</span>
          </p>
          <p className="mt-3 text-sm">Cabinet de transformation numérique. {SITE.slogan}</p>
          <div className="mt-4 flex gap-4 text-sm">
            <a href={SITE.linkedin} className="hover:text-white">
              LinkedIn
            </a>
            <a href={SITE.facebook} className="hover:text-white">
              Facebook
            </a>
          </div>
        </div>
        {COLS.map((col) => (
          <div key={col.titre}>
            <p className="text-sm font-semibold text-white">{col.titre}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.liens.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs md:flex-row md:justify-between md:px-8">
          <span>© {new Date().getFullYear()} Digital House. Tous droits réservés.</span>
          <span>{SITE.email}</span>
        </div>
      </div>
    </footer>
  );
}
