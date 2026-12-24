import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static (booking lives in Jane), so the build is plain files in out/.
  output: "export",
  images: { unoptimized: true },
  // Set only by the GitHub Pages demo, which lives in a subfolder (.github/workflows/deploy.yml).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  trailingSlash: Boolean(process.env.NEXT_PUBLIC_BASE_PATH),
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
