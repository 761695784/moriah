import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · Cadeaux personnalisés à Dakar`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#3b0b13",
    theme_color: "#3b0b13",
    lang: "fr-SN",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
