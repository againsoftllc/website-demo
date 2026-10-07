"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";

type Faq = { cat: string; q: string; a: ReactNode; text: string };
const faq = (cat: string, q: string, text: string, a?: ReactNode): Faq => ({ cat, q, text, a: a ?? <p>{text}</p> });

const FAQS: Faq[] = [
  faq("Orders", "How long does it take to process my order?", "Orders are usually processed within 48–72 hours, provided the items are in stock and payment verification is complete. Orders are not processed on weekends and holidays."),
  faq("Orders", "Should I confirm stock before paying?", "Yes. We strongly recommend confirming stock availability before making any payment. Call 01771-833944 (10am–8pm, Tuesday closed)."),
  faq("Orders", "What happens if my ordered item is out of stock?", "With your consent we will either replace it with another product or refund the amount you paid."),
  faq("Orders", "Can the price on the website be wrong?", "If a product is listed at an incorrect price because of an error, Ultra Technology may refuse or cancel orders for that product and correct the listing."),
  faq("Delivery", "How long does delivery take inside Dhaka?", "Inside Dhaka city, products are delivered within 1–4 working days after the order is confirmed. Cash on delivery is available."),
  faq("Delivery", "Do you deliver outside Dhaka?", "Yes, we ship to every part of Bangladesh by courier. The full price or a part of it must be paid in advance to book the product, and courier and conditional-payment charges are paid by the customer.", <p>Yes, we ship to every part of Bangladesh by courier. The full price or a part of it must be paid in advance to book the product, and courier and conditional-payment charges are paid by the customer. <Link href="/shipping">Shipping &amp; Delivery terms →</Link></p>),
  faq("Delivery", "How much is the delivery charge?", "Delivery charge depends on the product, its size and your location. Outside Dhaka it also depends on the courier service."),
  faq("Payment", "Which payment methods do you accept?", "Cash on delivery inside Dhaka, and online payment by bKash, Nagad, Rocket, VISA, Mastercard, AMEX and DBBL Nexus through the SSLCOMMERZ payment gateway."),
  faq("Payment", "How long does a refund take?", "Refunds can take 10–15 working days and may incur extra charges. Gateway charges deducted during the original payment are not refunded.", <p>Refunds can take <b>10–15 working days</b> and may incur extra charges. Gateway charges deducted during the original payment are not refunded. <Link href="/terms-conditions#payment">Payment terms →</Link></p>),
  faq("EMI", "Can I buy on EMI?", "Yes. Any product above ৳5,000 can be bought on EMI for 3 to 36 months (depending on the bank), online or in store, using a credit card.", <p>Yes. Any product above <b>৳5,000</b> can be bought on EMI for 3 to 36 months (depending on the bank), online or in store, using a credit card. <Link href="/emi">EMI details &amp; banks →</Link></p>),
  faq("EMI", "Is there a charge for EMI?", "Yes. SSLCOMMERZ applies an EMI charge that varies with the tenure and the bank. See the EMI page for each bank's rates."),
  faq("EMI", "Can I use a debit card for EMI?", "No. EMI is only available on credit cards from our partner banks."),
  faq("Warranty", "How do I claim warranty?", "Bring or send the product with proof of purchase (invoice or cash receipt) to our RMA & Service Center, Suite 1413, Level 14, Multiplan Center. Return delivery charges for warranty service are paid by the customer.", <p>Bring or send the product with proof of purchase (invoice or cash receipt) to our <Link href="/contact-us#service">RMA &amp; Service Center</Link>, Suite 1413, Level 14, Multiplan Center. Return delivery charges for warranty service are paid by the customer.</p>),
  faq("Warranty", "What voids the warranty?", "Physical damage, burn cases, improper installation, removed or tampered stickers, and damage from liquid or mishandling void the warranty."),
  faq("Warranty", "Who provides the warranty?", "Products carry the original manufacturer's warranty. Ultra Technology passes the manufacturer's warranty through to you.", <p>Products carry the original manufacturer&apos;s warranty. Ultra Technology passes the manufacturer&apos;s warranty through to you. <Link href="/terms-conditions#warranty">Warranty terms →</Link></p>),
  faq("Store", "Where is your showroom and when is it open?", "Shop #511-512, Level 5, ECS Computer City, Multiplan Center, New Elephant Road, Dhaka-1205. Open Wednesday to Monday, 10am – 8pm; closed on Tuesday.", <p>Shop #511-512, Level 5, ECS Computer City, Multiplan Center, New Elephant Road, Dhaka-1205. Open Wednesday to Monday, 10am – 8pm; closed on Tuesday. <Link href="/contact-us#stores">Get directions →</Link></p>),
];

const CATS = ["All", ...Array.from(new Set(FAQS.map((f) => f.cat)))];

const TOPICS: [string, string, string, ReactNode][] = [
  ["/shipping", "Shipping & Delivery", "Delivery times, COD and courier", <path key="p" d="M1 6h14v11H1zM15 10h4l3 3v4h-7" />],
  ["/emi", "EMI Details", "Banks, tenures and charges", <path key="p" d="M2 5h20v14H2zM2 10h20" />],
  ["/terms-conditions#warranty", "Warranty & RMA", "Claims and what's covered", <path key="p" d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" />],
  ["/terms-conditions#payment", "Payments & Refunds", "Gateway, refunds and timelines", <path key="p" d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />],
];

export default function HelpCenter() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return FAQS.filter((f) => (cat === "All" || f.cat === cat) && words.every((w) => `${f.q} ${f.text}`.toLowerCase().includes(w)));
  }, [q, cat]);

  return (
    <>
      <div className="hc-search">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search help — e.g. EMI, delivery, warranty" aria-label="Search help articles" />
        {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search">✕</button>}
      </div>

      <div className="hc-topics">
        {TOPICS.map(([href, title, sub, icon]) => (
          <Link key={href} href={href} className="hc-topic">
            <span className="ab-ic"><svg viewBox="0 0 24 24">{icon}</svg></span>
            <b>{title}</b><small>{sub}</small>
          </Link>
        ))}
      </div>

      <section className="emi-sec">
        <h2>Frequently asked questions</h2>
        <div className="hc-cats" role="tablist">
          {CATS.map((c) => <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        {list.length ? (
          <div className="hc-faqs">
            {list.map((f) => (
              <details key={f.q} className="emi-bank hc-faq">
                <summary><b>{f.q}</b><svg className="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></summary>
                <div className="emi-detail">{f.a}</div>
              </details>
            ))}
          </div>
        ) : (
          <p className="hc-empty">No answers match “{q}”. Try another word, or <Link href="/contact-us">contact us</Link> directly.</p>
        )}
      </section>
    </>
  );
}
