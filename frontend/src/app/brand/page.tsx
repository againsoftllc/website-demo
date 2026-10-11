import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { abs, breadcrumbLd, SITE_ID } from "@/lib/schema";
import BrandsView from "@/components/brands/BrandsView";
import { BRAND_LIST, brandHref } from "@/lib/brands";

export const metadata: Metadata = seo({
  alternates: { canonical: "/brand" },
  title: "All Brands A–Z",
  description: "Shop genuine products from AMD, Intel, ASUS, MSI, GIGABYTE, Corsair, Logitech and 40+ more authorized brands in Bangladesh.",
});

const brandsLd = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: abs("/brand"),
    name: "All Brands A–Z",
    isPartOf: { "@id": SITE_ID },
    mainEntity: { "@type": "ItemList", numberOfItems: BRAND_LIST.length, itemListElement: BRAND_LIST.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, url: abs(brandHref(b)) })) },
  },
  breadcrumbLd([["Brands", "/brand"]]),
];

export default function BrandsPage() {
  return (
    <>
      <JsonLd data={brandsLd} />
      <BrandsView />
    </>
  );
}
