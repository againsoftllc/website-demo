import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Stars } from "@/components/product/InfoTabs";
import BuyBox from "@/components/product/BuyBox";
import Gallery from "@/components/product/Gallery";
import InfoTabs from "@/components/product/InfoTabs";
import RailNav from "@/components/RailNav";
import CategoryBanner from "@/components/shop/CategoryBanner";
import ProductCard from "@/components/shop/ProductCard";
import { brandBySlug, brandSlug } from "@/lib/brands";
import { BUNDLES } from "@/lib/bundles";
import { specRows } from "@/lib/compare";
import { tk } from "@/lib/data";
import { alsoBought, features, offerOf, overview, questions, rating, reviews, siblingsOf, sku, stockQty, summary, variantsOf, warranty } from "@/lib/productInfo";
import { PRODUCTS, catBySlug, productBySlug, stockClass, type Product } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = productBySlug.get((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} Price in Bangladesh`,
    description: `Buy ${p.name} at ${tk(p.price)} in Bangladesh. ${p.spec}. ${warranty(p)}, 0% EMI and fast delivery.`,
  };
}

function Rail({ id, eyebrow, title, items }: { id: string; eyebrow: string; title: string; items: Product[] }) {
  if (!items.length) return null;
  return (
    <section className="wrap sec pd-rail">
      <div className="head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><RailNav id={id} /></div>
      <div className="rail together" id={id}>{items.map((x) => <ProductCard key={x.id} p={x} />)}</div>
    </section>
  );
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const p = productBySlug.get((await params).slug);
  if (!p) notFound();

  const cat = catBySlug(p.cat)!;
  const { avg, count } = rating(p);
  const brand = brandBySlug.get(brandSlug(p.brand));
  const bundle = BUNDLES.find((b) => b.items.some((x) => x.id === p.id));
  const specs: [string, string][] = [["Brand", p.brand], ["Model", p.name.replace(p.brand + " ", "")], ...specRows(p), ["Condition", p.condition], ["Warranty", warranty(p)]];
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
          <Link href="/">Home</Link><span>/</span><Link href="/category/all">Hardware</Link><span>/</span><Link href={`/category/${p.cat}`}>{cat.name}</Link>
        </nav>
        <h1 className="pd-title">{p.name}</h1>
        <p className="pd-lead">{summary(p)}</p>

        <div className="pd-top">
          <div className="pd-left">
            <dl className="pd-strip">
              <div><dt>Product ID</dt><dd>{sku(p)}</dd></div>
              <div><dt>Customer rating</dt><dd>{count ? <><Stars n={avg} /> {avg.toFixed(1)} <em>({count})</em></> : <>No reviews yet</>}</dd></div>
              <div><dt>Availability</dt><dd><span className={`stk ${stockClass(p.stock)}`}>{p.stock}</span>{p.stock === "In stock" && <em>({stockQty(p)} pcs)</em>}</dd></div>
              <div><dt>Customer questions</dt><dd><a href="#pd-questions" className="pd-qlink">{qa.length} answered</a></dd></div>
            </dl>
            <Gallery p={p} offer={offer} />
            <CategoryBanner cat={p.cat} href={`/category/${p.cat}`} />
          </div>
          <BuyBox p={p} offer={offer} variants={variantsOf(p)} siblings={siblingsOf(p)} brand={brand} bundle={bundle} brandCount={brand?.count ?? 0} />
        </div>
      </div>

      <InfoTabs name={p.name} overview={overview(p)} specs={specs} features={features(p)} questions={qa} reviews={reviews(p)} avg={avg} count={count} />

      <Rail id="related" eyebrow="You may also need" title="Related products" items={alsoBought(p)} />
    </>
  );
}
