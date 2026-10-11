import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = seo({
  alternates: { canonical: "/terms-conditions" },
  // the previous shop's title and description, word for word (no ranking change at launch)
  title: { absolute: "Ultratech Terms & Conditions | Know Your Rights & Responsibilities" },
  description: "Read Ultratech’s Terms & Conditions for a clear understanding of your rights, usage policies, and our service commitments. Stay informed!",
});

const SECTIONS: [string, string, ReactNode][] = [
  ["disclaimer", "Disclaimer", <>
    <p>Prices, specifications and terms of offers are subject to change without prior notice. ULTRA TECHNOLOGY is not responsible for typographical and/or photographic errors. Retail products are covered by the original manufacturer&apos;s warranty.</p>
    <p>ULTRA TECHNOLOGY does not provide technical support or sales advice. All images shown on our website are either digitally enhanced or taken from other websites; a product&apos;s colour, size and texture may differ from what is shown. Your order may be voided without notice.</p>
  </>],
  ["payment", "Payment terms", <>
    <p>We strongly recommend confirming stock availability before making any payment. Online payments are received through the <b>SSLCOMMERZ</b> digital payment gateway, and additional gateway charges may apply to online payments.</p>
    <p>If a payment needs to be refunded, it can take <b>10–15 working days</b> and may incur extra charges. Charges deducted during the original payment will not be refunded with a refund request. All payment terms and rights are reserved by SSLCOMMERZ. Please read these payment terms carefully before making any transaction, along with our EMI terms and <Link href="/refund">Refund &amp; Return Policy</Link>.</p>
  </>],
  ["listings", "Product listings", <>
    <p>ULTRA TECHNOLOGY strives for accuracy in all item descriptions, photographs, compatibility references, detailed specifications, pricing, links and any other product-related information on or referenced by our website.</p>
    <p>Because of human error and other factors, we cannot guarantee that every item description, photograph, compatibility reference, specification, price, link or other product information is entirely accurate, complete or current, and we cannot accept responsibility for such errors.</p>
  </>],
  ["processing", "Processing time", <>
    <p>You can expect your order to be processed within about <b>48–72 hours</b>, provided the items are in stock and there are no issues with payment verification. ULTRA TECHNOLOGY does not guarantee same-day delivery but will try to achieve it wherever possible. Orders are not processed on weekends and holidays. Please also read our Delivery Terms.</p>
  </>],
  ["pricing-errors", "Pricing errors & external links", <>
    <p>If a product on our website is listed at an incorrect price because of a typographical, informational, technical or other error, ULTRA TECHNOLOGY may, at its sole discretion, refuse and/or cancel any order for that product and immediately amend, correct and/or remove the incorrect information.</p>
    <p>Links from ULTRA TECHNOLOGY to other websites are provided as resources for customers looking for more information and/or expert opinion. ULTRA TECHNOLOGY does not accept responsibility for claims and/or representations made on those or any other websites.</p>
  </>],
  ["rma", "RMA claim", <>
    <p>To claim a warranty, the customer must provide proof of purchase (invoice or cash receipt). Customers pay return delivery charges for all warranty services. ULTRA TECHNOLOGY reserves the right to refuse service to anyone.</p>
    <p>ULTRA TECHNOLOGY cannot guarantee the compatibility of items. Please contact the manufacturer(s) directly if you have problems or concerns about compatibility. To learn more about refunds, returns and dead-on-arrival items, see our <Link href="/refund">Return &amp; Refund Policy</Link>.</p>
  </>],
  ["damage", "Physical damage policy", <>
    <p>Physical damage to any product bought from ULTRA TECHNOLOGY voids its warranty coverage. Improper installation, physical damage, burn cases, removed or tampered stickers, and damage caused by liquid or mishandling will void the warranty.</p>
    <p>ULTRA TECHNOLOGY will return any physically damaged product to the customer at the customer&apos;s expense.</p>
  </>],
  ["warranty", "Warranties: all products sold with manufacturer warranty only", <>
    <p>ULTRA TECHNOLOGY is a retailer only; products sold by ULTRA TECHNOLOGY are not manufactured by ULTRA TECHNOLOGY. Products may, however, be covered by each manufacturer&apos;s warranty, service and support policy (if any).</p>
    <p>ULTRA TECHNOLOGY assigns and passes through to the customer any warranty of the manufacturer, and the customer acknowledges that it shall have recourse only under such warranties and only against the manufacturer of the products. ULTRA TECHNOLOGY makes no representation or express warranty regarding the product except those stated in this document, and disclaims all other warranties, express or implied, as to any product, including without limitation the implied warranties of merchantability and fitness for a particular purpose.</p>
  </>],
];

export default function TermsPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/terms-conditions", "Terms & Conditions", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Terms &amp; Conditions</b></nav>
      <header className="tc-head">
        <span className="eyebrow">Legal</span>
        <h1>Terms &amp; Conditions</h1>
        <p>Please read these terms before placing an order with Ultra Technology. By ordering from us you agree to them.</p>
      </header>

      <div className="tc-grid">
        <nav className="tc-toc" aria-label="On this page">
          <span className="side-h">On this page</span>
          <ol>{SECTIONS.map(([id, title], i) => <li key={id}><a href={`#${id}`}><em>{String(i + 1).padStart(2, "0")}</em>{title}</a></li>)}</ol>
          <div className="tc-help">
            <b>Questions?</b>
            <p>Call <a href="tel:+8801898883491">01898-883491</a> or visit our showroom at Multiplan Center.</p>
          </div>
        </nav>
        <article className="tc-body">
          {SECTIONS.map(([id, title, body], i) => (
            <section key={id} id={id}>
              <h2><em>{String(i + 1).padStart(2, "0")}</em>{title}</h2>
              {body}
            </section>
          ))}
          <p className="tc-foot">Also see: <Link href="/privacy-policy">Privacy Policy</Link> · <Link href="/about-ultra-technology">About Ultra Technology</Link></p>
        </article>
      </div>
    </div>
  );
}
