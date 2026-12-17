import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ship the share-image fonts with the serverless function in case it regenerates.
  outputFileTracingIncludes: {
    "/opengraph-image": [
      "./node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff",
      "./node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff",
      "./node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff",
      "./node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff",
    ],
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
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
