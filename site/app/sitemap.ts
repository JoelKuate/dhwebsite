import type { MetadataRoute } from "next";
import { domaines } from "@/data/domaines";
import { categories, services } from "@/data/services";
import { secteurs } from "@/data/secteurs";
import { solutions } from "@/data/solutions";
import { getArticles } from "@/lib/articles";

const BASE = "https://dhcompany.pro";

export default function sitemap(): MetadataRoute.Sitemap {
  const statiques = [
    "",
    "/domaines",
    "/services",
    "/solutions",
    "/secteurs",
    "/actualites",
    "/agenda",
    "/realisations",
    "/a-propos",
    "/contact",
  ];
  return [
    ...statiques.map((p) => ({ url: `${BASE}${p}` })),
    ...domaines.map((d) => ({ url: `${BASE}/domaines/${d.slug}` })),
    ...categories.map((c) => ({ url: `${BASE}/services/${c.slug}` })),
    ...services.map((s) => ({ url: `${BASE}/services/${s.categorie}/${s.slug}` })),
    ...secteurs.map((s) => ({ url: `${BASE}/secteurs/${s.slug}` })),
    ...solutions.map((s) => ({ url: `${BASE}/solutions/${s.slug}` })),
    ...getArticles().map((a) => ({ url: `${BASE}/actualites/${a.slug}` })),
  ];
}
