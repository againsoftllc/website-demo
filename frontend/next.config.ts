import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* categories and products moved from /category/{slug} and /product/{slug} to /{slug}, brands from /brands to /brand;
     keep old links and saved banner/menu hrefs working */
  redirects() {
    return [
      { source: "/category/:slug", destination: "/:slug", permanent: true },
      { source: "/product/:slug", destination: "/:slug", permanent: true },
      { source: "/brands", destination: "/brand", permanent: true },
      // slug characters only: /brands/{slug}.svg logos in public/ must not be redirected
      { source: "/brands/:slug([a-z0-9-]+)", destination: "/brand/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
