import type { Metadata } from "next";
import Link from "next/link";
import { Stars } from "@/components/product/InfoTabs";
import BuyBox from "@/components/product/BuyBox";
import Gallery from "@/components/product/Gallery";
import InfoTabs from "@/components/product/InfoTabs";
import CategoryBanner from "@/components/shop/CategoryBanner";
import { brandBySlug, brandSlug } from "@/lib/brands";
import { BUNDLES } from "@/lib/bundles";
import { specRows } from "@/lib/compare";
import { tk } from "@/lib/data";
import { alsoBought, offerOf, overview, questions, rating, reviews, sku, summary, variantsOf, warranty } from "@/lib/productInfo";
import { catBySlug, stockClass, type Product } from "@/lib/products";

/* product page body; routed from src/app/[slug] */
export function productMetadata(p: Product): Metadata {
  return {
    title: `${p.name} Price in Bangladesh`,
    description: `Buy ${p.name} at ${tk(p.price)} in Bangladesh. ${p.spec}. ${warranty(p)}, 0% EMI and fast delivery.`,
  };
}

export default function ProductView({ p }: { p: Product }) {
  const cat = catBySlug(p.cat)!;
  const { avg, count } = rating(p);
  const brand = brandBySlug.get(brandSlug(p.brand));
  const bundle = BUNDLES.find((b) => b.items.some((x) => x.id === p.id));
  const specs: [string, string][] = [["Brand", p.brand], ["Model", p.name.replace(p.brand + " ", "")], ...specRows(p), ...(p.options?.Color ? [["Color", p.options.Color] as [string, string]] : []), ["Condition", p.condition], ["Warranty", warranty(p)]];
  const qa = questions(p);
  const offer = offerOf(p);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: sku(p),
    brand: { "@type": "Brand", name: p.brand },
    category: cat.name,
    description: summary(p),
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: p.price,
      availability: `https://schema.org/${p.stock === "In stock" ? "InStock" : p.stock === "Pre-order" ? "PreOrder" : "OutOfStock"}`,
      itemCondition: `https://schema.org/${p.condition === "New" ? "NewCondition" : p.condition === "Refurbished" ? "RefurbishedCondition" : "UsedCondition"}`,
    },
    ...(count ? { aggregateRating: { "@type": "AggregateRating", ratingValue: avg, reviewCount: count } } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap pd-page">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/all">Hardware</Link><span>/</span><Link href={`/${p.cat}`}>{cat.name}</Link>
        </nav>
        <h1 className="pd-title">{p.name}</h1>
        <p className="pd-lead">{summary(p)}</p>

        <div className="pd-top">
          <div className="pd-left">
            <dl className="pd-strip">
              <div><dt>Product ID</dt><dd>{sku(p)}</dd></div>
              <div><dt>Customer rating</dt><dd><a href="#pd-reviews" className="pd-qlink pd-rlink">{count ? <><Stars n={avg} /> {avg.toFixed(1)} <em>({count})</em></> : <>No reviews yet</>}</a></dd></div>
              <div><dt>Availability</dt><dd><span className={`stk ${stockClass(p.stock)}`}>{p.stock}</span></dd></div>
              <div><dt>Questions</dt><dd><a href="#pd-questions" className="pd-qlink">{qa.length} answered</a></dd></div>
            </dl>
            <Gallery p={p} offer={offer} />
            <CategoryBanner cat={p.cat} href={`/${p.cat}`} />
          </div>
          <BuyBox p={p} offer={offer} variants={variantsOf(p)} brand={brand} bundle={bundle} brandCount={brand?.count ?? 0} />
        </div>
      </div>

      <InfoTabs name={p.name} overview={overview(p)} specs={specs} questions={qa} reviews={reviews(p)} avg={avg} count={count} related={alsoBought(p)} />

    </>
  );
}
