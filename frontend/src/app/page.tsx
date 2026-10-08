import type { Metadata } from "next";
import About from "@/components/About";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Promotions from "@/components/Promotions";
import { Brands, Builds, Categories, Combos, FeaturedProducts, LatestPosts } from "@/components/Sections";
import Stories from "@/components/Stories";
import { FAQ } from "@/lib/data";
import { storeLd } from "@/lib/schema";

export const metadata: Metadata = { alternates: { canonical: "/" } };
/* category counts and new arrivals come from the catalogue API — refresh every minute */
export const revalidate = 60;

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={[storeLd(), faqLd]} />
      <Hero />
      <Promotions />
      <Categories />
      <Combos />
      <Builds />
      <FeaturedProducts />
      <Brands />
      <Stories />
      <LatestPosts />
      <About />
    </>
  );
}
