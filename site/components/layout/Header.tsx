"use client";
import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/data/site";

const NAV = [
  {
    label: "Expertises",
    href: "/expertises",
    children: [
      { label: "Conseiller — Advisory", href: "/expertises/conseiller" },
      { label: "Construire — Build & Integrate", href: "/expertises/construire" },
      { label: "Opérer — Managed Services", href: "/expertises/operer" },
      { label: "Former — Academy", href: "/expertises/former" },
      { label: "Investir — Ventures", href: "/expertises/investir" },
    ],
  },
  { label: "Souveraineté", href: "/souverainete", children: [] as { label: string; href: string }[] },
  {
    label: "Secteurs",
    href: "/secteurs",
    children: [
      { label: "Santé", href: "/secteurs/sante" },
      { label: "Industrie 4.0", href: "/secteurs/industrie" },
      { label: "Secteur public & institutionnel", href: "/secteurs/secteur-public" },
      { label: "PME & indépendants", href: "/secteurs/pme-independants" },
      { label: "Droit & professions réglementées", href: "/secteurs/droit" },
      { label: "Éducation & formation", href: "/secteurs/education" },
    ],
  },
  { label: "Francophonie", href: "/francophonie", children: [] },
  {
    label: "Produits",
    href: "/produits",
    children: [
      { label: "FormIA — copilote des formateurs", href: "/produits/formia" },
      { label: "Jurisis — assistant juridique IA", href: "/produits/jurisis" },
      { label: "Indibot — assistant des indépendants", href: "/produits/indibot" },
      { label: "ia4africa.org — l'IA en Afrique", href: "/produits/ia4africa" },
    ],
  },
  { label: "Academy", href: "/academy", children: [] },
  { label: "Ressources", href: "/ressources", children: [] },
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
            Cabinet de conseil en IA, souverain — au service de toute la Francophonie. 600+
            organisations accompagnées.
          </span>
          <Link href="/souverainete" className="font-semibold text-white underline-offset-2 hover:underline">
            Notre approche souveraine →
          </Link>
        </div>
      </div>

      <header className="border-b border-line bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10 lg:px-14">
          <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
            Digital House<span className="text-accent">.</span>
          </Link>

          {/* Desktop */}
          <nav className="hidden items-center gap-5 lg:flex">
            {NAV.map((item) => (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 whitespace-nowrap font-display text-sm font-semibold text-ink/75 transition-colors hover:text-accent"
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
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#2b8fe6] hover:shadow-md"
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
