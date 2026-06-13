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
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          Digital House<span className="text-accent">.</span>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <div key={item.href} className="group relative">
              <Link href={item.href} className="text-sm font-medium text-muted hover:text-ink">
                {item.label}
              </Link>
              {item.children.length > 0 && (
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="w-72 rounded-lg border border-neutral-200 bg-white p-2 shadow-lg">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded-md px-3 py-2 text-sm text-muted hover:bg-soft hover:text-ink"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link
            href={SITE.rdvUrl}
            className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-[#d8341f]"
          >
            Prendre rendez-vous
          </Link>
        </nav>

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
        <nav className="border-t border-neutral-200 bg-white px-5 pb-6 lg:hidden">
          {NAV.map((item) => (
            <div key={item.href} className="border-b border-neutral-100 py-3">
              <div className="flex items-center justify-between">
                <Link href={item.href} className="font-medium" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {item.children.length > 0 && (
                  <button
                    onClick={() => setOpenSub(openSub === item.href ? null : item.href)}
                    aria-label={`Ouvrir ${item.label}`}
                    className="px-2 text-muted"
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
            className="mt-4 block rounded-md bg-accent px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Prendre rendez-vous
          </Link>
        </nav>
      )}
    </header>
  );
}
