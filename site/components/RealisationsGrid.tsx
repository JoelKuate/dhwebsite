"use client";
import { useState } from "react";
import { realisations } from "@/data/realisations";
import { secteurs } from "@/data/secteurs";
import SceneIllustration from "@/components/visuals/SceneIllustration";

export default function RealisationsGrid() {
  const [filtre, setFiltre] = useState<string | null>(null);
  const liste = filtre ? realisations.filter((r) => r.secteur === filtre) : realisations;
  const secteurTitre = (slug: string) => secteurs.find((s) => s.slug === slug)?.titre ?? slug;
  const secteurScene = (slug: string) => secteurs.find((s) => s.slug === slug)?.scene ?? "spark";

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
          <div
            key={r.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-line transition-shadow hover:shadow-lg"
          >
            <div>
              <SceneIllustration scene={secteurScene(r.secteur)} className="h-36 w-full" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow text-accent">{secteurTitre(r.secteur)}</p>
              <p className="mt-2 font-extrabold tracking-tight">{r.titre}</p>
              <p className="mt-2 flex-1 text-sm text-muted">{r.resume}</p>
              <p className="mt-3 text-sm font-semibold text-ink">→ {r.resultat}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
