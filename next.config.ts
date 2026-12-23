import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The month of the last build, shown in the footer, so the date never needs a manual edit.
  env: { UPDATED: new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" }) },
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
