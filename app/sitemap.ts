import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/metadata";
import { univers } from "@/data/univers";

const routes = ["", "/nos-creations", "/cadeaux-numeriques", "/cadeaux-numeriques/demo", "/idees-cadeaux", "/occasions", "/creer-mon-cadeau", "/nos-realisations", "/notre-histoire", "/entreprises", "/contact", "/faq", "/informations-pratiques", "/mentions-legales", "/politique-de-confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes, ...univers.map((u) => `/nos-creations/${u.slug}`)].map((r) => ({ url: `${site.url}${r}` }));
}
