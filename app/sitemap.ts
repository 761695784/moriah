import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/metadata";
import { univers } from "@/data/univers";

/** Date de la dernière mise à jour éditoriale du site (à avancer quand le contenu change). */
const MAJ = "2026-12-08";

type Entry = { path: string; priority: number; freq: "weekly" | "monthly" | "yearly"; images?: string[] };

const pages: Entry[] = [
  { path: "", priority: 1, freq: "weekly", images: ["/og-moriah-gift.jpg"] },
  { path: "/idees-cadeaux", priority: 0.9, freq: "weekly" },
  { path: "/nos-creations", priority: 0.9, freq: "monthly" },
  { path: "/creer-mon-cadeau", priority: 0.9, freq: "monthly" },
  { path: "/entreprises", priority: 0.8, freq: "monthly" },
  { path: "/occasions", priority: 0.8, freq: "monthly" },
  { path: "/cadeaux-numeriques", priority: 0.8, freq: "monthly" },
  { path: "/nos-realisations", priority: 0.7, freq: "monthly" },
  { path: "/notre-histoire", priority: 0.6, freq: "yearly" },
  { path: "/contact", priority: 0.7, freq: "yearly" },
  { path: "/faq", priority: 0.6, freq: "monthly" },
  { path: "/informations-pratiques", priority: 0.5, freq: "monthly" },
  { path: "/cadeaux-numeriques/demo", priority: 0.4, freq: "yearly" },
  { path: "/mentions-legales", priority: 0.2, freq: "yearly" },
  { path: "/politique-de-confidentialite", priority: 0.2, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const all: Entry[] = [
    ...pages,
    ...univers.map((u) => ({ path: `/nos-creations/${u.slug}`, priority: 0.8, freq: "monthly" as const, images: u.images.map((i) => `${i.src}.webp`) })),
  ];
  return all.map((e) => ({
    url: `${site.url}${e.path}`,
    lastModified: MAJ,
    changeFrequency: e.freq,
    priority: e.priority,
    ...(e.images ? { images: e.images.map((i) => `${site.url}${i}`) } : {}),
  }));
}
