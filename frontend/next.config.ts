import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* categories and products moved from /category/{slug} and /product/{slug} to /{slug}; keep old links and saved banner/menu hrefs working */
  redirects() {
    return [
      { source: "/category/:slug", destination: "/:slug", permanent: true },
      { source: "/product/:slug", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
