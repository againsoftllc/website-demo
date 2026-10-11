import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import EmiBanks from "@/components/emi/EmiBanks";
import { BANKS, TERMS } from "@/lib/emi";

export const metadata: Metadata = seo({
  alternates: { canonical: "/emi" },
  // the previous shop's title and description, word for word (no ranking change at launch)
  title: { absolute: "Ultratech EMI Offer in BD | Easy Monthly Installment on Tech Products" },
  description: "Buy your favorite tech products from Ultratech with easy EMI in Bangladesh. Flexible payment, 0% interest & fast approval. Shop smart today!",
});

export default function EmiPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/emi", "EMI Details", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>EMI Details</b></nav>

      <header className="tc-head">
        <span className="eyebrow">EMI Terms &amp; Conditions</span>
        <h1>Ultra Technology EMI</h1>
        <p lang="bn">ULTRA TECHNOLOGY থেকে পণ্য ক্রয়ে পাচ্ছেন <b>৩৬ মাস</b> পর্যন্ত EMI সুবিধা। অনলাইন এবং অফলাইন উভয় ক্ষেত্রেই উপভোগ করতে পারবেন।</p>
      </header>

      <div className="emi-stats">
        <div><b>36</b><span>months max tenure</span></div>
        <div><b>৳5,000+</b><span>minimum purchase</span></div>
        <div><b>{BANKS.length}</b><span>partner banks</span></div>
        <div><b>Credit card</b><span>online &amp; in-store</span></div>
      </div>

      <section className="emi-sec">
        <h2>EMI (Equated Monthly Installment) Terms &amp; Conditions</h2>
        <ol className="emi-terms" lang="bn">{TERMS.map((t, i) => <li key={i}><em>{i + 1}</em>{t}</li>)}</ol>
      </section>

      <section className="emi-sec">
        <h2>Banks with EMI facility &amp; charges</h2>
        <p className="emi-note">Find your card’s bank to see the SSLCOMMERZ EMI charge for each tenure. The charge is added to the product price.</p>
        <EmiBanks />
      </section>

      <div className="tc-help emi-help">
        <b>Need help choosing an EMI plan?</b>
        <p>Call <a href="tel:+8801771833944">01771-833944</a> or visit our showroom at Multiplan Center. Also see our <Link href="/terms-conditions#payment">Payment Terms</Link>.</p>
      </div>
    </div>
  );
}
