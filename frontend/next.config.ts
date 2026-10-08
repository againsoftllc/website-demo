import type { NextConfig } from "next";

/* the AgainERP admin shows this shop in an iframe (Website → Live Edit / preview) */
const ADMIN_ORIGINS = [
  "http://localhost:3260",
  "http://127.0.0.1:3260",
  ...(process.env.NEXT_PUBLIC_ADMIN_ORIGIN ?? "").split(",").map((s) => s.trim()).filter(Boolean),
];

const nextConfig: NextConfig = {
  headers() {
    return [{ source: "/:path*", headers: [{ key: "Content-Security-Policy", value: `frame-ancestors 'self' ${[...new Set(ADMIN_ORIGINS)].join(" ")}` }] }];
  },
  /* categories and products moved from /category/{slug} and /product/{slug} to /{slug}, brands from /brands to /brand;
     keep old links and saved banner/menu hrefs working */
  redirects() {
    return [
      { source: "/category/:slug", destination: "/:slug", permanent: true },
      { source: "/product/:slug", destination: "/:slug", permanent: true },
      { source: "/brands", destination: "/brand", permanent: true },
      // slug characters only: /brands/{slug}.svg logos in public/ must not be redirected
      { source: "/brands/:slug([a-z0-9-]+)", destination: "/brand/:slug", permanent: true },
      // pages renamed (#section anchors carry over)
      { source: "/about", destination: "/about-ultra-technology", permanent: true },
      { source: "/terms", destination: "/terms-conditions", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
    ];
  },
};

export default nextConfig;
