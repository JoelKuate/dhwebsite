"use client";
import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/data/site";

const NAV = [
  {
    label: "Domaines d'action",
    href: "/domaines",
    children: [
      { label: "Accélérer la compétitivité par l'IA", href: "/domaines/ia-competitivite" },
      { label: "Réussir la transformation digitale", href: "/domaines/transformation-digitale" },
      { label: "Sécuriser les organisations", href: "/domaines/cybersecurite" },
      { label: "Former les talents de demain", href: "/domaines/formation-talents" },
      { label: "Connecter les territoires", href: "/domaines/connectivite" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Expertise", href: "/services/expertise" },
      { label: "Documents & Outils", href: "/services/documents-outils" },
      { label: "Développement de marchés", href: "/services/developpement-de-marches" },
      { label: "Données & Analyse", href: "/services/donnees-analyse" },
      { label: "Formations", href: "/services/formations" },
      { label: "Avantages", href: "/services/avantages" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Jurisis — IA juridique", href: "/solutions/jurisis" },
      { label: "Indibot — 10 000 prompts", href: "/solutions/indibot" },
    ],
  },
  {
    label: "Secteurs",
    href: "/secteurs",
    children: [
      { label: "Juridique", href: "/secteurs/juridique" },
      { label: "E-commerce & Retail", href: "/secteurs/ecommerce-retail" },
      { label: "Finance", href: "/secteurs/finance" },
      { label: "Associations & ONG", href: "/secteurs/associations-ong" },
      { label: "Secteur public", href: "/secteurs/secteur-public" },
      { label: "Éducation", href: "/secteurs/education" },
    ],
  },
  { label: "Actualités", href: "/actualites", children: [] as { label: string; href: string }[] },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <div className="sticky top-0 z-50">
      {/* Barre d'annonce */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-2 text-center text-[12px] md:px-8">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-accent sm:inline-block" />
          <span className="text-neutral-300">
            Nouveau : Indibot — 10 000 prompts pour booster votre productivité.
          </span>
          <Link href="/solutions/indibot" className="font-semibold text-white underline-offset-2 hover:underline">
            Découvrir →
          </Link>
        </div>
      </div>

      <header className="border-b border-line bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10 lg:px-14">
          <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
            Digital House<span className="text-accent">.</span>
          </Link>

          {/* Desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 font-display text-[15px] font-semibold text-ink/75 transition-colors hover:text-accent"
                >
                  {item.label}
                  {item.children.length > 0 && (
                    <svg
                      className="mt-0.5 opacity-50 transition-transform group-hover:rotate-180"
                      width="9"
                      height="9"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </Link>
                {item.children.length > 0 && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="w-80 rounded-2xl border border-line bg-white p-2 shadow-xl shadow-ink/5">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block rounded-xl px-3.5 py-2.5 text-sm text-muted transition-colors hover:bg-soft hover:text-ink"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/contact"
              className="font-display text-[15px] font-semibold text-ink/75 hover:text-accent"
            >
              Contact
            </Link>
            <Link
              href={SITE.rdvUrl}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#d8341f] hover:shadow-md"
            >
              Prendre rendez-vous
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="block h-0.5 w-6 bg-ink" />
            <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
            <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="max-h-[80vh] overflow-y-auto border-t border-line bg-white px-5 pb-6 lg:hidden">
            {NAV.map((item) => (
              <div key={item.href} className="border-b border-line/70 py-3">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="font-display text-base font-semibold"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children.length > 0 && (
                    <button
                      onClick={() => setOpenSub(openSub === item.href ? null : item.href)}
                      aria-label={`Ouvrir ${item.label}`}
                      className="px-2 text-xl leading-none text-muted"
                    >
                      {openSub === item.href ? "−" : "+"}
                    </button>
                  )}
                </div>
                {openSub === item.href &&
                  item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className="mt-2 block pl-3 text-sm text-muted"
                      onClick={() => setOpen(false)}
                    >
                      {c.label}
                    </Link>
                  ))}
              </div>
            ))}
            <Link
              href={SITE.rdvUrl}
              className="mt-5 block rounded-full bg-accent px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Prendre rendez-vous
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}
