import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Composants serveur mis en cache par défaut (Next 16) : les scènes animées sont des îlots client.
  cacheComponents: true,
  partialPrefetching: true,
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
