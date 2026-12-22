import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static (booking lives in Jane), so the build is plain files in out/.
  output: "export",
  images: { unoptimized: true },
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
