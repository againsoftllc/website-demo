import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView, { type Query } from "@/components/shop/CategoryView";
import { BRAND_LIST, brandBySlug } from "@/lib/brands";

export function generateStaticParams() {
  return BRAND_LIST.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/brands/[slug]">): Promise<Metadata> {
  const b = brandBySlug.get((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} Price in Bangladesh — Ultra Technology`,
    description: `Buy genuine ${b.name} products with official warranty. ${b.count} products in stock, 0% EMI and fast delivery.`,
  };
}

export default async function BrandPage({ params, searchParams }: PageProps<"/brands/[slug]">) {
  const brand = brandBySlug.get((await params).slug);
  if (!brand) notFound();

  const sp = await searchParams;
  const query: Query = {};
  for (const k of ["cat", "cond", "stock", "min", "max", "sort", "per", "page"] as const) {
    const v = sp[k];
    if (typeof v === "string") query[k] = v;
  }
  return <CategoryView key={brand.slug} slug="all" brand={brand} query={query} />;
}
