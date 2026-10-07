import { POSTS } from "./blog";
import { BRAND_LIST, brandHref } from "./brands";
import { BUNDLES } from "./bundles";
import { CATEGORIES, PRODUCTS, productHref } from "./products";

/* XML sitemaps: /sitemap.xml is an index pointing at one file per kind under /sitemaps/. */

export const SITE = "https://www.ultratech.com.bd";
const STYLE = "/sitemaps/sitemap.xsl";

type Entry = { path: string; lastmod?: string; freq?: "daily" | "weekly" | "monthly" | "yearly"; priority?: number };

/** the catalogue has no per-item dates, so it's stamped with the build time */
const built = new Date().toISOString();
const day = (d: string) => new Date(d).toISOString();

export const SITEMAPS: Record<string, () => Entry[]> = {
  product: () => [
    ...PRODUCTS.map((p) => ({ path: productHref(p), freq: "daily" as const, priority: 0.8 })),
    ...BUNDLES.map((b) => ({ path: `/bundles/${b.slug}`, freq: "weekly" as const, priority: 0.7 })),
  ],
  category: () => [
    { path: "/all", freq: "daily", priority: 0.8 },
    ...CATEGORIES.map((c) => ({ path: `/${c.slug}`, freq: "daily" as const, priority: 0.9 })),
  ],
  manufacturer: () => [
    { path: "/brand", freq: "weekly", priority: 0.6 },
    ...BRAND_LIST.map((b) => ({ path: brandHref(b), freq: "weekly" as const, priority: 0.6 })),
  ],
  information: () =>
    [
      ["/", 1, "daily"], ["/about-ultra-technology", 0.5], ["/contact-us", 0.5], ["/help", 0.4], ["/emi", 0.5],
      ["/pc-builder", 0.7, "weekly"], ["/bundles", 0.7, "weekly"], ["/warranty", 0.3], ["/shipping", 0.3],
      ["/refund", 0.3], ["/privacy-policy", 0.2], ["/terms-conditions", 0.2],
    ].map(([path, priority, freq]) => ({ path: path as string, priority: priority as number, freq: (freq ?? "monthly") as Entry["freq"] })),
  blog: () => {
    const latest = POSTS.reduce((m, p) => (p.date > m ? p.date : m), "");
    return [
      { path: "/blog", lastmod: latest && day(latest), freq: "weekly", priority: 0.6 },
      ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, lastmod: day(p.date), freq: "monthly" as const, priority: 0.6 })),
    ];
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const head = `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="${STYLE}"?>\n`;

function xml(body: string) {
  return new Response(head + body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

export function sitemapIndex() {
  const items = Object.entries(SITEMAPS).map(([name, list]) => {
    const dates = list().map((e) => e.lastmod ?? built);
    const lastmod = dates.reduce((m, d) => (d > m ? d : m), "");
    return `  <sitemap>\n    <loc>${SITE}/sitemaps/${name}-sitemap.xml</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`;
  });
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`);
}

export function urlSet(name: keyof typeof SITEMAPS) {
  const urls = SITEMAPS[name]().map((e) =>
    `  <url>\n    <loc>${esc(e.path === "/" ? SITE : SITE + e.path)}</loc>\n    <lastmod>${e.lastmod ?? built}</lastmod>\n` +
    (e.freq ? `    <changefreq>${e.freq}</changefreq>\n` : "") +
    (e.priority != null ? `    <priority>${e.priority.toFixed(1)}</priority>\n` : "") +
    "  </url>");
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
}
