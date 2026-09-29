import About from "@/components/About";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Promotions from "@/components/Promotions";
import { Brands, Builds, Categories, Combos } from "@/components/Sections";
import Stories from "@/components/Stories";
import { FAQ } from "@/lib/data";

const storeLd = {
  "@context": "https://schema.org",
  "@type": "ElectronicsStore",
  name: "Ultra Technology",
  url: "https://www.ultratech.com.bd",
  telephone: "+8801771833944",
  address: { "@type": "PostalAddress", streetAddress: "Shop #511-512, Level 5, ECS Computer City, Multiplan Center, New Elephant Road", addressLocality: "Dhaka", postalCode: "1205", addressCountry: "BD" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday"], opens: "10:00", closes: "20:00" }],
  paymentAccepted: "Cash, bKash, Nagad, Visa, Mastercard, AMEX, EMI",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })),
};

const ld = (o: object) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(storeLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />
      <Header />
      <main>
        <Hero />
        <Promotions />
        <Categories />
        <Combos />
        <Builds />
        <Brands />
        <Stories />
        <About />
      </main>
      <Footer />
    </>
  );
}
