import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { brandNode, listingLd } from "@/lib/schema";
import { notFound } from "next/navigation";
import CategoryView, { type Query } from "@/components/shop/CategoryView";
import { BRAND_LIST, brandBySlug, brandSlug } from "@/lib/brands";
import { PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return BRAND_LIST.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/brand/[slug]">): Promise<Metadata> {
  const b = brandBySlug.get((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} Price in Bangladesh`,
    description: `Buy genuine ${b.name} products with official warranty. ${b.count} products in stock, 0% EMI and fast delivery.`,
    alternates: { canonical: `/brand/${b.slug}` },
  };
}

export default async function BrandPage({ params, searchParams }: PageProps<"/brand/[slug]">) {
  const brand = brandBySlug.get((await params).slug);
  if (!brand) notFound();

  const sp = await searchParams;
  const query: Query = {};
  for (const k of ["cat", "stock", "min", "max", "sort", "per", "page"] as const) {
    const v = sp[k];
    if (typeof v === "string") query[k] = v;
  }
  const ld = listingLd(`/brand/${brand.slug}`, `${brand.name} Products`, `Genuine ${brand.name} products with official warranty in Bangladesh.`,
    PRODUCTS.filter((p) => brandSlug(p.brand) === brand.slug), [["Brands", "/brand"], [brand.name, `/brand/${brand.slug}`]], brandNode(brand));
  return (
    <>
      <JsonLd data={ld} />
      <CategoryView key={brand.slug} slug="all" brand={brand} query={query} />
    </>
  );
}
