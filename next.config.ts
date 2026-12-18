import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  // Old Wix URLs.
  async redirects() {
    return [
      { source: "/consultation", destination: "/professionals/emdr-consultation", permanent: true },
      { source: "/interns", destination: "/professionals/internships", permanent: true },
      { source: "/ceu", destination: "/professionals/continuing-education", permanent: true },
    ];
  },
  // Preview build: block indexing on every route.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
