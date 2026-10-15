import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import About from "@/components/About";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Promotions from "@/components/Promotions";
import { Brands, Builds, Categories, Combos, FeaturedProducts, LatestPosts } from "@/components/Sections";
import Stories from "@/components/Stories";
import { SHOW_HAPPY_CUSTOMERS } from "@/lib/features";
import { FAQ } from "@/lib/data";
import { storeLd } from "@/lib/schema";
import { getHomeSlides } from "@/lib/shop/api";

// the previous shop's home title and description, word for word — the most-ranked page should not change at launch
export const metadata: Metadata = seo({
  title: { absolute: "Ultra Technology | Computer Shop in Bangladesh | Custom PC & PC Builder" },
  description: "PC Builder Bangladesh by Ultra Technology. Build your custom PC online with compatible components, live prices, expert guidance, and exciting gifts.",
  alternates: { canonical: "/" },
});
/* category counts and new arrivals come from the catalogue API — refresh every minute */
export const revalidate = 60;

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })),
};

export default async function Home() {
  // the slider's slides from AgainERP (images in R2); null = the built-in ones
  const slides = await getHomeSlides();
  return (
    <>
      <JsonLd data={[storeLd(), faqLd]} />
      <Hero slides={slides} />
      <Promotions />
      <Categories />
      <Combos />
      <Builds />
      <FeaturedProducts />
      <Brands />
      {SHOW_HAPPY_CUSTOMERS && <Stories />}
      <LatestPosts />
      <About />
    </>
  );
}
