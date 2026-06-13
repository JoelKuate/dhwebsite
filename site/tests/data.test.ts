import { describe, expect, it } from "vitest";
import { domaines } from "../data/domaines";
import { categories, services } from "../data/services";
import { secteurs } from "../data/secteurs";
import { solutions } from "../data/solutions";
import { realisations } from "../data/realisations";

const serviceSlugs = new Set(services.map((s) => s.slug));
const categorieSlugs = new Set(categories.map((c) => c.slug));
const secteurSlugs = new Set(secteurs.map((s) => s.slug));

function uniques(slugs: string[]) {
  return new Set(slugs).size === slugs.length;
}

describe("intégrité des données", () => {
  it("slugs uniques dans chaque collection", () => {
    expect(uniques(domaines.map((d) => d.slug))).toBe(true);
    expect(uniques(services.map((s) => s.slug))).toBe(true);
    expect(uniques(secteurs.map((s) => s.slug))).toBe(true);
    expect(uniques(solutions.map((s) => s.slug))).toBe(true);
    expect(uniques(realisations.map((r) => r.slug))).toBe(true);
  });

  it("chaque service référence une catégorie existante", () => {
    for (const s of services) expect(categorieSlugs.has(s.categorie), s.slug).toBe(true);
  });

  it("les servicesLies des domaines existent", () => {
    for (const d of domaines)
      for (const ref of d.servicesLies)
        expect(serviceSlugs.has(ref), `${d.slug} -> ${ref}`).toBe(true);
  });

  it("les servicesPertinents des secteurs existent", () => {
    for (const s of secteurs)
      for (const ref of s.servicesPertinents)
        expect(serviceSlugs.has(ref), `${s.slug} -> ${ref}`).toBe(true);
  });

  it("le secteur de chaque réalisation existe", () => {
    for (const r of realisations) expect(secteurSlugs.has(r.secteur), r.slug).toBe(true);
  });

  it("comptes attendus", () => {
    expect(domaines).toHaveLength(5);
    expect(categories).toHaveLength(6);
    expect(secteurs).toHaveLength(6);
    expect(solutions).toHaveLength(2);
  });
});
