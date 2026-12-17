import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Addresses from the first version of the site keep working.
  async redirects() {
    return [
      { source: "/classes", destination: "/collections/live-classes", permanent: true },
      { source: "/courses", destination: "/collections/video-courses", permanent: true },
      { source: "/courses/:slug", destination: "/programs/:slug", permanent: true },
      { source: "/programs", destination: "/collections/all", permanent: true },
      { source: "/about", destination: "/pages/about-us", permanent: true },
      { source: "/contact", destination: "/pages/contact-us", permanent: true },
      { source: "/privacy", destination: "/pages/privacy-policy", permanent: true },
      { source: "/terms", destination: "/pages/terms-conditions", permanent: true },
      { source: "/refunds", destination: "/pages/terms-conditions", permanent: true },
      { source: "/student", destination: "/a/members", permanent: true },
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
