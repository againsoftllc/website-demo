import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = seo({
  alternates: { canonical: "/shipping" },
  title: "Shipping & Delivery",
  description: "Ultra Technology delivery terms: cash on delivery inside Dhaka within 1–4 working days, and nationwide courier delivery across Bangladesh.",
});

const ZONES: [string, string, ReactNode, string[]][] = [
  ["dhaka", "ঢাকা শহরের মধ্যে", <svg key="i" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>, [
    "আমাদের ক্যাশ অন ডেলিভারি (COD) এর মাধ্যমে পণ্য গ্রহণ করার সুবিধা রয়েছে।",
    "অর্ডার কনফার্ম হওয়ার ১-৪ কার্যদিবসের মধ্যে পণ্য ডেলিভারি করা হয়।",
    "ডেলিভারি চার্জ পণ্য, স্থান এবং পণ্যের আকার ভেদে পরিবর্তন হতে পারে।",
  ]],
  ["outside", "ঢাকা শহরের বাইরে", <svg key="i" viewBox="0 0 24 24"><rect x="1" y="6" width="14" height="11" /><path d="M15 10h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>, [
    "বাংলাদেশের সব প্রান্তে কুরিয়ারের মাধ্যমে পণ্য পাঠানো হয়।",
    "অনলাইন অর্ডারের ক্ষেত্রে কুরিয়ার সার্ভিসের মাধ্যমে ডেলিভারি করা হয়।",
    "প্রোডাক্ট এর বুকিং এর জন্য পণ্যের সম্পূর্ণ মূল্য অথবা কিছু অংশ অগ্রিম প্রদান করতে হবে।",
    "কুরিয়ার সার্ভিস চার্জ এবং কন্ডিশনাল পেমেন্ট এর চার্জ ক্রেতা প্রদান করবে।",
    "প্রোডাক্ট পৌঁছানোর সময় এবং ডেলিভারি চার্জ নির্ভর করবে নির্দিষ্ট কুরিয়ার সার্ভিস ও প্রোডাক্ট এর ভিন্নতার উপর।",
  ]],
];

export default function ShippingPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/shipping", "Shipping & Delivery", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Shipping &amp; Delivery</b></nav>

      <header className="tc-head">
        <span className="eyebrow">Delivery terms</span>
        <h1>Shipping &amp; Delivery</h1>
        <p lang="bn">অনলাইন ডেলিভারি এর শর্তাবলী নিম্নরূপ —</p>
      </header>

      <div className="emi-stats">
        <div><b>1–4 days</b><span>delivery inside Dhaka</span></div>
        <div><b>COD</b><span>cash on delivery in Dhaka</span></div>
        <div><b>64 districts</b><span>nationwide by courier</span></div>
        <div><b>Advance</b><span>booking outside Dhaka</span></div>
      </div>

      <div className="ship-zones">
        {ZONES.map(([id, title, icon, items]) => (
          <section key={id} id={id} className="ship-zone">
            <h2><span className="ab-ic">{icon}</span>{title}</h2>
            <ol className="emi-terms" lang="bn">{items.map((t, i) => <li key={i}><em>{i + 1}</em>{t}</li>)}</ol>
          </section>
        ))}
      </div>

      <p className="ship-note" lang="bn">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>
        অর্ডারকৃত পণ্য স্টকে না থাকলে ক্রেতার সম্মতিক্রমে পণ্য পরিবর্তন অথবা মূল্য রিফান্ড করা হবে।
      </p>

      <div className="tc-help emi-help">
        <b>Questions about your delivery?</b>
        <p>Call <a href="tel:+8801771833944">01771-833944</a> (10am–8pm, Tuesday closed). Also see our <Link href="/terms-conditions#processing">processing time</Link> and <Link href="/emi">EMI details</Link>.</p>
      </div>
    </div>
  );
}
