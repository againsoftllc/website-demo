import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { listingLd } from "@/lib/schema";
import { notFound } from "next/navigation";
import ProductView, { productMetadata } from "@/components/product/ProductView";
import CategoryView, { type Query } from "@/components/shop/CategoryView";
import PriceList from "@/components/shop/PriceList";
import { CATEGORIES, PRODUCTS, catBySlug, productBySlug } from "@/lib/products";

/* one top-level address space: /all, /{category}, /{product} — a category wins if both match */
const isListing = (slug: string) => slug === "all" || !!catBySlug(slug);

export function generateStaticParams() {
  return [{ slug: "all" }, ...CATEGORIES.map((c) => ({ slug: c.slug })), ...PRODUCTS.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isListing(slug)) {
    const p = productBySlug.get(slug);
    return p ? productMetadata(p) : {};
  }
  const name = catBySlug(slug)?.name ?? "All Products";
  return {
    title: `${name} Price in Bangladesh`,
    description: `Buy genuine ${name.toLowerCase()} at the best price in Bangladesh. Official warranty, 0% EMI on 29 banks, fast delivery.`,
    // filtered, sorted and paged views all point at the plain listing
    alternates: { canonical: `/${slug}` },
  };
}

export default async function SlugPage({ params, searchParams }: PageProps<"/[slug]">) {
  const { slug } = await params;
  if (!isListing(slug)) {
    const p = productBySlug.get(slug);
    if (!p) notFound();
    return <ProductView p={p} />;
  }

  const sp = await searchParams;
  const query: Query = {};
  for (const k of ["q", "brand", "stock", "min", "max", "sort", "per", "page"] as const) {
    const v = sp[k];
    if (typeof v === "string") query[k] = v;
  }

  // remount on category/search change so filter state starts fresh
  const cat = catBySlug(slug);
  const name = cat?.name ?? "All Products";
  const ld = listingLd(`/${slug}`, name, `Buy genuine ${name.toLowerCase()} at the best price in Bangladesh.`, cat ? PRODUCTS.filter((p) => p.cat === slug) : PRODUCTS, [[name, `/${slug}`]]);
  return (
    <>
      <JsonLd data={ld} />
      <CategoryView key={`${slug}|${query.q ?? ""}|${query.brand ?? ""}`} slug={slug} query={query}>
        {slug !== "all" && <PriceList slug={slug} />}
      </CategoryView>
    </>
  );
}
