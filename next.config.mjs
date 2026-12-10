/** @type {import('next').NextConfig} */
const nextConfig = {
  // Composants serveur mis en cache par défaut (Next 16) : les scènes animées sont des îlots client.
  cacheComponents: true,
  partialPrefetching: true,
  // Le service worker doit toujours être revalidé, sinon les mises à jour de la PWA restent bloquées.
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
