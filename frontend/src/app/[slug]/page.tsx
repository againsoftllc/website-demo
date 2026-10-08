import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { listingLd } from "@/lib/schema";
import { notFound } from "next/navigation";
import BrandListing, { BRAND_QUERY_KEYS, brandFor, brandMetadata } from "@/components/shop/BrandListing";
import ProductView, { productMetadata } from "@/components/product/ProductView";
import CategoryView from "@/components/shop/CategoryView";
import { listQuery, readQuery, type Query, type ShopCategory } from "@/lib/shop/listing";
import PriceList from "@/components/shop/PriceList";
import { getFacets, getProduct, listProducts, resolveSlug, type Resolved } from "@/lib/shop/api";
import { callForPrice } from "@/lib/products";

/* one top-level address space, like the live site: /all, /{category}, /{product}, /{brand}.
   Everything comes from the AgainERP API; pages are rendered on request and cached for a minute. */
export const revalidate = 60;

type Cat = Extract<Resolved, { type: "category" }>["category"];

async function what(slug: string) {
  if (slug === "all") return { type: "all" as const };
  return resolveSlug(slug);
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = await what(slug);
  if (r?.type === "product") {
    const p = await getProduct(slug);
    return p ? productMetadata(p) : {};
  }
  if (r?.type === "category") {
    const c = r.category;
    return {
      title: c.meta_title || `${c.name} Price in Bangladesh`,
      description: c.meta_description || `Buy genuine ${c.name.toLowerCase()} at the best price in Bangladesh. Official warranty, 0% EMI on 29 banks, fast delivery.`,
      // filtered, sorted and paged views all point at the plain listing
      alternates: { canonical: `/${slug}` },
    };
  }
  if (r?.type === "brand") {
    const b = await brandFor(r.brand.slug);
    return b ? brandMetadata(b) : {};
  }
  if (r?.type === "all") return { title: "All Products Price in Bangladesh", alternates: { canonical: "/all" } };
  return {};
}

export default async function SlugPage({ params, searchParams }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const r = await what(slug);
  if (!r) notFound();
  if (r.type === "brand") {
    const brand = await brandFor(r.brand.slug);
    if (!brand) notFound();
    return <BrandListing brand={brand} query={readQuery(await searchParams, BRAND_QUERY_KEYS)} />;
  }

  if (r.type === "product") {
    const p = await getProduct(slug);
    if (!p) notFound();
    // related = newest from the same category
    if (p.cat) p.related = (await listProducts({ category: p.cat, perPage: 11 }).catch(() => ({ items: [] }))).items.filter((x) => x.id !== p.id).slice(0, 10);
    return <ProductView p={p} />;
  }

  const query = readQuery(await searchParams, ["q", "brand", "spec", "stock", "min", "max", "sort", "per", "page"]);
  const cat: Cat | undefined = r.type === "category" ? r.category : undefined;
  return <Listing slug={slug} query={query} cat={cat} />;
}

async function Listing({ slug, query, cat }: { slug: string; query: Query; cat?: Cat }) {
  const lq = listQuery(slug, query);
  const [res, facets] = await Promise.all([listProducts(lq), getFacets(lq).catch(() => null)]);
  const unfiltered = !query.q && !query.brand && !query.spec && !query.stock && !query.min && !query.max;
  // the price list: the category's 10 newest products on offer (compare-at price), only on the plain listing
  const priceItems = cat && unfiltered
    ? (await listProducts({ category: slug, onSale: true, perPage: 20 }).catch(() => ({ items: [] }))).items.filter((p) => !callForPrice(p)).slice(0, 10)
    : [];

  const name = cat?.name ?? "All Products";
  const category: ShopCategory | undefined = cat && { slug: cat.slug, name: cat.name, intro: cat.meta_description };
  const ld = listingLd(`/${slug}`, name, `Buy genuine ${name.toLowerCase()} at the best price in Bangladesh.`, res.items, [[name, `/${slug}`]]);
  return (
    <>
      <JsonLd data={ld} />
      {/* remount on category/search change so filter state starts fresh */}
      <CategoryView key={`${slug}|${query.q ?? ""}|${query.brand ?? ""}`} slug={slug} query={query} category={category} initial={{ ...res, facets }}>
        {cat && <PriceList name={cat.name} items={priceItems} about={unfiltered ? cat.description : null} />}
      </CategoryView>
    </>
  );
}
