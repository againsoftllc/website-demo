import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import HelpCenter from "@/components/contact/HelpCenter";

export const metadata: Metadata = seo({
  alternates: { canonical: "/help" },
  title: "Help Center",
  description: "Answers to common questions about ordering, delivery, payment, EMI and warranty at Ultra Technology.",
});

export default function HelpPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/help", "Help Center", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Help Center</b></nav>

      <header className="tc-head">
        <span className="eyebrow">Support</span>
        <h1>How can we help?</h1>
        <p>Search our answers on orders, delivery, payment, EMI and warranty — or reach our team directly.</p>
      </header>

      <HelpCenter />

      <div className="tc-help emi-help hc-still">
        <b>Still need help?</b>
        <p>Call <a href="tel:+8801898883491">01898-883491</a> (Online Support) or visit our <Link href="/contact-us">Contact page</Link> to message us on WhatsApp.</p>
      </div>
    </div>
  );
}
