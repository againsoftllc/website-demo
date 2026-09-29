import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView, { type Query } from "@/components/shop/CategoryView";
import { CATEGORIES, catBySlug } from "@/lib/products";

export function generateStaticParams() {
  return [{ slug: "all" }, ...CATEGORIES.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const name = catBySlug(slug)?.name ?? "All Products";
  return {
    title: `${name} Price in Bangladesh — Ultra Technology`,
    description: `Buy genuine ${name.toLowerCase()} at the best price in Bangladesh. Official warranty, 0% EMI on 29 banks, fast delivery.`,
  };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  if (slug !== "all" && !catBySlug(slug)) notFound();

  const sp = await searchParams;
  const query: Query = {};
  for (const k of ["q", "brand", "cond", "stock", "min", "max", "sort", "per", "page"] as const) {
    const v = sp[k];
    if (typeof v === "string") query[k] = v;
  }

  // remount on category/search change so filter state starts fresh
  return <CategoryView key={`${slug}|${query.q ?? ""}|${query.brand ?? ""}`} slug={slug} query={query} />;
}
