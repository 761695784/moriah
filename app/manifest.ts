import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/metadata";

/**
 * Manifeste de l'application installable (PWA).
 * Chrome / Edge / Android exigent au minimum une icône 192 px ET une icône 512 px,
 * un start_url, un affichage "standalone" et un service worker (public/sw.js).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${site.name} · Cadeaux personnalisés à Dakar`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#3b0b13",
    theme_color: "#3b0b13",
    lang: "fr-SN",
    dir: "ltr",
    categories: ["shopping", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "Créer mon cadeau",
        short_name: "Créer",
        url: "/creer-mon-cadeau",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
    screenshots: [
      {
        src: "/pwa/accueil-mobile.webp",
        sizes: "780x1688",
        type: "image/webp",
        form_factor: "narrow",
        label: "Accueil Moriah Gift",
      },
    ],
  };
}
