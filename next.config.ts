import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A fully static site (HTML, CSS, JS in `out/`), so it can be served by GitHub Pages.
  output: "export",
  // Static export has no image optimisation server.
  images: { unoptimized: true },
  turbopack: {
    // There's a stray package-lock.json in the home folder; pin the project root here.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
