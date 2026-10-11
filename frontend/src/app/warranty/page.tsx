import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import type { ReactNode } from "react";
import { BRANCHES, directionsUrl, tel } from "@/lib/stores";

export const metadata: Metadata = seo({
  alternates: { canonical: "/warranty" },
  title: "Warranty & RMA",
  description: "How to claim warranty at Ultra Technology: manufacturer warranty coverage, what voids it, and the RMA process at our service center in Multiplan Center, Dhaka.",
});

const SERVICE = BRANCHES.find((b) => b.id === "service")!;

const SECTIONS: [string, string, ReactNode, string[]][] = [
  ["coverage", "Warranty coverage", <svg key="i" viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" /></svg>, [
    "All products are sold with the original manufacturer's warranty only. The warranty period is shown on each product page and on your invoice.",
    "Ultra Technology is a retailer and passes the manufacturer's warranty through to the customer.",
    "Warranty service is handled through our RMA & Service Center, subject to the manufacturer's policy.",
    "Retail products are covered by the original manufacturer's warranty, service and support policy (if any).",
  ]],
  ["void", "What voids the warranty", <svg key="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" /></svg>, [
    "Physical damage, burn cases, or damage caused by liquid or mishandling.",
    "Removed, broken or tampered warranty stickers and serial numbers.",
    "Improper installation, or modifications by an unauthorised person.",
    "Physically damaged products are returned to the customer at the customer's expense.",
  ]],
  ["process", "RMA process", <svg key="i" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" /></svg>, [
    "Call the Warranty hotline to describe the problem and get guidance before you come in.",
    "Bring or send the product to the RMA & Service Center with its proof of purchase (invoice or cash receipt).",
    "Our team checks the product and logs the claim. You receive an RMA slip; keep it to collect the product.",
    "The product is repaired, replaced or sent to the manufacturer, depending on the brand's warranty policy.",
    "We contact you once it is ready to collect or send back.",
  ]],
  ["checklist", "Before you submit", <svg key="i" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>, [
    "Back up your data. We are not responsible for data on storage devices, laptops or phones.",
    "Remove passwords and screen locks, or share them with the service team.",
    "Include the original box and accessories where possible.",
    "Customers pay return delivery charges for all warranty services.",
  ]],
];

export default function WarrantyPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/warranty", "Warranty & RMA", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Warranty &amp; RMA</b></nav>

      <header className="tc-head">
        <span className="eyebrow">After-sales service</span>
        <h1>Warranty &amp; RMA</h1>
        <p>What your warranty covers and how to make a claim at our service center.</p>
      </header>

      <div className="emi-stats">
        <div><b>Official</b><span>manufacturer warranty</span></div>
        <div><b>Invoice</b><span>required for every claim</span></div>
        <div><b>Level 14</b><span>Multiplan Center RMA desk</span></div>
        <div><b>6 days</b><span>a week, Tuesday closed</span></div>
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
        <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
        <span><b>{SERVICE.name}</b>: {SERVICE.address}. {SERVICE.hours}. <a href={directionsUrl(SERVICE)} target="_blank" rel="noopener noreferrer">Get directions →</a></span>
      </p>

      <div className="tc-help emi-help">
        <b>Need warranty support?</b>
        <p>Call Warranty at <a href={tel("01898-883486")}>01898-883486</a> or the Service Center at <a href={tel(SERVICE.phone)}>{SERVICE.phone}</a>. Also see our <Link href="/terms-conditions#warranty">warranty terms</Link> and <Link href="/refund">Return &amp; Refund Policy</Link>.</p>
      </div>
    </div>
  );
}
