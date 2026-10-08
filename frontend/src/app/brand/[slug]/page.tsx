import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { brandNode, listingLd } from "@/lib/schema";
import { notFound } from "next/navigation";
import CategoryView from "@/components/shop/CategoryView";
import { listQuery, readQuery } from "@/lib/shop/listing";
import { brandTile } from "@/lib/brands";
import { getBrands, getFacets, listProducts, media } from "@/lib/shop/api";

/* a brand's store page — products from the AgainERP API, rendered on request and cached for a minute */
export const revalidate = 60;

async function brandFor(slug: string) {
  const b = (await getBrands().catch(() => [])).find((x) => x.slug === slug);
  return b ? brandTile(b.name, b.slug, media(b.logo_url)) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/brand/[slug]">): Promise<Metadata> {
  const b = await brandFor((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} Price in Bangladesh`,
    description: `Buy genuine ${b.name} products with official warranty, 0% EMI and fast delivery in Bangladesh.`,
    alternates: { canonical: `/brand/${b.slug}` },
  };
}

export default async function BrandPage({ params, searchParams }: PageProps<"/brand/[slug]">) {
  const brand = await brandFor((await params).slug);
  if (!brand) notFound();

  const query = readQuery(await searchParams, ["spec", "stock", "min", "max", "sort", "per", "page"]);
  const lq = listQuery("all", query, brand.slug);
  const [res, facets] = await Promise.all([listProducts(lq), getFacets(lq).catch(() => null)]);
  brand.count = res.total;
  const ld = listingLd(`/brand/${brand.slug}`, `${brand.name} Products`, `Genuine ${brand.name} products with official warranty in Bangladesh.`,
    res.items, [["Brands", "/brand"], [brand.name, `/brand/${brand.slug}`]], brandNode(brand));
  return (
    <>
      <JsonLd data={ld} />
      <CategoryView key={brand.slug} slug="all" brand={brand} query={query} initial={{ ...res, facets }} />
    </>
  );
}
