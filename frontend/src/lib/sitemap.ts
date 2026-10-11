import { BUNDLES } from "./bundles";
import { blogCategories, blogPosts, getBrands, getCategories, listProducts, type ApiCategory } from "./shop/api";

/* XML sitemaps: /sitemap.xml is an index pointing at one file per kind under /sitemaps/.
   Products, categories and brands are the real catalogue (AgainERP API), at their flat /{slug} URLs.
   Every <loc> uses the address the sitemap was requested on — http://localhost:3000 locally, the shop's own
   domain once live — so a sitemap never points at another site. */

/** the live shop — only a fallback when there is no request (e.g. a build-time render) */
export const SITE = "https://www.ultratech.com.bd";
const STYLE = "/sitemaps/sitemap.xsl";

/** the site's own origin, from the request (proxies: x-forwarded-host / -proto) */
export function siteBase(req?: Request | { headers: Headers }): string {
  const h = req?.headers;
  const host = h?.get("x-forwarded-host") ?? h?.get("host");
  if (!host) return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || SITE;
  const proto = h?.get("x-forwarded-proto")?.split(",")[0] ?? (/^(localhost|127\.|\[::1\])/.test(host) ? "http" : "https");
  return `${proto}://${host}`;
}

/** `image`: the page's main photo (image sitemap, as the previous shop's had — Google Images) */
type Entry = { path: string; lastmod?: string; freq?: "daily" | "weekly" | "monthly" | "yearly"; priority?: number; image?: string };

/** the catalogue has no per-item dates in the list API, so it's stamped with the time the list was read */
let stamp = new Date().toISOString();
const day = (d: string) => new Date(d).toISOString();

/* every product page that answers — listed ones and unlisted ones such as discontinued products, whose
   old URLs stay indexed — read in parallel pages and kept for an hour (13k products = 67 API pages) */
const HOUR = 3_600_000;
type Page = { slug: string; image?: string };
let productCache: { at: number; slugs: Promise<Page[]> } | null = null;
function productSlugs() {
  if (!productCache || Date.now() - productCache.at > HOUR) {
    const slugs = (async () => {
      const per = 200;
      const pick = (items: { slug: string; image?: string }[]) => items.map((x) => ({ slug: x.slug, image: x.image }));
      const first = await listProducts({ perPage: per, includeHidden: true });
      const pages = Math.ceil(first.total / per);
      const rest: Page[][] = [];
      for (let p = 2; p <= pages; p += 6) {
        const batch = await Promise.all(
          Array.from({ length: Math.min(6, pages - p + 1) }, (_, i) => listProducts({ perPage: per, page: p + i, includeHidden: true }).then((r) => pick(r.items))),
        );
        rest.push(...batch);
      }
      stamp = new Date().toISOString();
      const seen = new Set<string>();
      return [...pick(first.items), ...rest.flat()].filter((x) => !seen.has(x.slug) && !!seen.add(x.slug));
    })();
    slugs.catch(() => { productCache = null; });
    productCache = { at: Date.now(), slugs };
  }
  return productCache.slugs;
}

const flatten = (nodes: ApiCategory[]): ApiCategory[] => nodes.flatMap((c) => [c, ...flatten(c.children ?? [])]);

export const SITEMAPS: Record<string, () => Promise<Entry[]>> = {
  product: async () => [
    ...(await productSlugs()).map(({ slug, image }) => ({ path: `/${slug}`, freq: "daily" as const, priority: 0.8, image })),
    ...BUNDLES.map((b) => ({ path: `/bundles/${b.slug}`, freq: "weekly" as const, priority: 0.7 })),
  ],
  category: async () => [
    { path: "/all", freq: "daily", priority: 0.8 },
    ...flatten(await getCategories()).map((c) => ({ path: `/${c.slug}`, freq: "daily" as const, priority: c.parent_id ? 0.8 : 0.9 })),
  ],
  manufacturer: async () => [
    { path: "/brand", freq: "weekly", priority: 0.6 },
    ...(await getBrands()).map((b) => ({ path: `/${b.slug}`, freq: "weekly" as const, priority: 0.6 })),
  ],
  information: async () =>
    [
      ["/", 1, "daily"], ["/about-ultra-technology", 0.5], ["/contact-us", 0.5], ["/help", 0.4], ["/emi", 0.5],
      ["/pc-builder", 0.7, "weekly"], ["/bundles", 0.7, "weekly"], ["/warranty", 0.3], ["/shipping", 0.3],
      ["/refund", 0.3], ["/privacy-policy", 0.2], ["/terms-conditions", 0.2],
    ].map(([path, priority, freq]) => ({ path: path as string, priority: priority as number, freq: (freq ?? "monthly") as Entry["freq"] })),
  blog: async () => {
    const [POSTS, cats] = await Promise.all([blogPosts().catch(() => []), blogCategories().catch(() => [])]);
    const latest = POSTS.reduce((m, p) => ((p.updated ?? p.date) > m ? (p.updated ?? p.date) : m), "");
    return [
      { path: "/blog", lastmod: latest && day(latest), freq: "weekly", priority: 0.6 },
      ...cats.map((c) => ({ path: `/blog/${c.slug}`, freq: "weekly" as const, priority: 0.5 })),
      ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, lastmod: day(p.updated ?? p.date), freq: "monthly" as const, priority: 0.6 })),
    ];
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const head = `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="${STYLE}"?>\n`;

function xml(body: string) {
  return new Response(head + body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

export async function sitemapIndex(req: Request) {
  const base = siteBase(req);
  const items = await Promise.all(Object.entries(SITEMAPS).map(async ([name, list]) => {
    const dates = (await list().catch(() => [] as Entry[])).map((e) => e.lastmod ?? stamp);
    const lastmod = dates.reduce((m, d) => (d > m ? d : m), stamp);
    return `  <sitemap>\n    <loc>${esc(`${base}/sitemaps/${name}-sitemap.xml`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`;
  }));
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`);
}

export async function urlSet(req: Request, name: keyof typeof SITEMAPS) {
  const base = siteBase(req);
  let entries: Entry[];
  try {
    entries = await SITEMAPS[name]();
  } catch {
    return new Response("Catalogue unavailable", { status: 503 });
  }
  const abs = (u: string) => (/^https?:\/\//.test(u) ? u : base + u);
  const urls = entries.map((e) =>
    `  <url>\n    <loc>${esc(e.path === "/" ? base : base + e.path)}</loc>\n    <lastmod>${e.lastmod ?? stamp}</lastmod>\n` +
    (e.freq ? `    <changefreq>${e.freq}</changefreq>\n` : "") +
    (e.priority != null ? `    <priority>${e.priority.toFixed(1)}</priority>\n` : "") +
    (e.image ? `    <image:image>\n      <image:loc>${esc(abs(e.image))}</image:loc>\n    </image:image>\n` : "") +
    "  </url>");
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`);
}
