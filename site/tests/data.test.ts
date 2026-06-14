import { describe, expect, it } from "vitest";
import { poles } from "../data/poles";
import { produits } from "../data/produits";
import { secteurs } from "../data/secteurs";
import { realisations } from "../data/realisations";

const secteurSlugs = new Set(secteurs.map((s) => s.slug));

function uniques(slugs: string[]) {
  return new Set(slugs).size === slugs.length;
}

describe("intégrité des données (modèle cabinet)", () => {
  it("slugs uniques dans chaque collection", () => {
    expect(uniques(poles.map((p) => p.slug))).toBe(true);
    expect(uniques(produits.map((p) => p.slug))).toBe(true);
    expect(uniques(secteurs.map((s) => s.slug))).toBe(true);
    expect(uniques(realisations.map((r) => r.slug))).toBe(true);
  });

  it("chaque pôle a une promesse, des practices et des formats", () => {
    for (const p of poles) {
      expect(p.promesse.length, p.slug).toBeGreaterThan(0);
      expect(p.practices.length, p.slug).toBeGreaterThan(0);
      expect(p.formats.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("chaque secteur a des cas d'usage et des technologies", () => {
    for (const s of secteurs) {
      expect(s.casUsage.length, s.slug).toBeGreaterThan(0);
      expect(s.technologies.length, s.slug).toBeGreaterThan(0);
    }
  });

  it("le secteur de chaque réalisation existe", () => {
    for (const r of realisations) expect(secteurSlugs.has(r.secteur), r.slug).toBe(true);
  });

  it("comptes attendus", () => {
    expect(poles).toHaveLength(5);
    expect(produits).toHaveLength(4);
    expect(secteurs).toHaveLength(6);
  });
});
