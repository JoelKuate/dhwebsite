"use client";
import { useState } from "react";
import { realisations } from "@/data/realisations";
import { secteurs } from "@/data/secteurs";

export default function RealisationsGrid() {
  const [filtre, setFiltre] = useState<string | null>(null);
  const liste = filtre ? realisations.filter((r) => r.secteur === filtre) : realisations;
  const secteurTitre = (slug: string) => secteurs.find((s) => s.slug === slug)?.titre ?? slug;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFiltre(null)}
          className={`rounded-full border px-4 py-1.5 text-sm ${
            filtre === null ? "border-ink bg-ink text-white" : "border-neutral-200 hover:border-ink"
          }`}
        >
          Tous
        </button>
        {secteurs.map((s) => (
          <button
            key={s.slug}
            onClick={() => setFiltre(s.slug)}
            className={`rounded-full border px-4 py-1.5 text-sm ${
              filtre === s.slug
                ? "border-ink bg-ink text-white"
                : "border-neutral-200 hover:border-ink"
            }`}
          >
            {s.titre}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {liste.map((r) => (
          <div key={r.slug} className="rounded-lg border border-neutral-200 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              {secteurTitre(r.secteur)}
            </p>
            <p className="mt-2 font-bold">{r.titre}</p>
            <p className="mt-2 text-sm text-muted">{r.resume}</p>
            <p className="mt-3 text-sm font-medium text-ink">→ {r.resultat}</p>
          </div>
        ))}
      </div>
    </>
  );
}
