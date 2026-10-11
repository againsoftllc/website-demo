import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = seo({
  alternates: { canonical: "/refund" },
  title: "Return & Refund Policy",
  description: "Ultra Technology return and refund policy: dead-on-arrival replacements, eligible returns, refund timelines and how to make a claim.",
});

const SECTIONS: [string, string, ReactNode, string[]][] = [
  ["returns", "Eligible returns", <svg key="i" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>, [
    "Report any issue within 3 days of receiving the product, with the invoice or cash receipt.",
    "The product must be in its original box with all accessories, manuals, gifts and seals intact.",
    "Items found dead on arrival (DOA) or with a manufacturing defect are replaced after inspection by our service team.",
    "If the wrong product was delivered, we will exchange it at no extra cost.",
  ]],
  ["not-eligible", "Not eligible", <svg key="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" /></svg>, [
    "Physically damaged, burnt, liquid-damaged or tampered products.",
    "Products with removed or broken warranty stickers, serial numbers or seals.",
    "Opened software, licences, consumables and products bought on clearance or as special offers.",
    "Change of mind or compatibility issues after the product has been opened or used.",
  ]],
  ["refunds", "Refunds", <svg key="i" viewBox="0 0 24 24"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>, [
    "If an ordered product is out of stock, with your consent we will replace it or refund the amount you paid.",
    "Approved refunds are returned to the original payment method and can take 10–15 working days.",
    "Gateway charges deducted during the original payment are not refunded, and extra charges may apply.",
    "Delivery and courier charges are non-refundable unless the return is caused by our mistake.",
  ]],
  ["claim", "How to claim", <svg key="i" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" /></svg>, [
    "Call Online Support or visit our showroom with your order number and invoice.",
    "Bring or send the product to our RMA & Service Center for inspection.",
    "Once inspected, we will confirm a replacement, exchange or refund.",
    "Return delivery charges are paid by the customer unless the item was DOA or incorrect.",
  ]],
];

export default function RefundPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/refund", "Return & Refund Policy", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Return &amp; Refund</b></nav>

      <header className="tc-head">
        <span className="eyebrow">Customer service</span>
        <h1>Return &amp; Refund Policy</h1>
        <p>What can be returned, how refunds work and how to make a claim.</p>
      </header>

      <div className="emi-stats">
        <div><b>3 days</b><span>to report an issue</span></div>
        <div><b>DOA</b><span>replaced after inspection</span></div>
        <div><b>10–15 days</b><span>refund processing</span></div>
        <div><b>Invoice</b><span>required for all claims</span></div>
      </div>

      <div className="ship-zones">
        {SECTIONS.map(([id, title, icon, items]) => (
          <section key={id} id={id} className="ship-zone">
            <h2><span className="ab-ic">{icon}</span>{title}</h2>
            <ol className="emi-terms">{items.map((t, i) => <li key={i}><em>{i + 1}</em>{t}</li>)}</ol>
          </section>
        ))}
      </div>

      <p className="ship-note">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>
        Check your product in front of the delivery person before accepting it. Claims for physical damage are not accepted after delivery.
      </p>

      <div className="tc-help emi-help">
        <b>Need to return something?</b>
        <p>Call Online Support at <a href="tel:+8801898883491">01898-883491</a> or Warranty at <a href="tel:+8801898883486">01898-883486</a> (10am–8pm, Tuesday closed). Also see our <Link href="/terms-conditions#warranty">warranty terms</Link> and <Link href="/shipping">shipping details</Link>.</p>
      </div>
    </div>
  );
}
