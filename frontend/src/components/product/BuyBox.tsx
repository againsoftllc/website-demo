"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Brand } from "@/lib/brands";
import type { Bundle } from "@/lib/bundles";
import { tk } from "@/lib/data";
import { stockQty } from "@/lib/productInfo";
import { productHref, type Product } from "@/lib/products";
import BrandLogo from "../brands/BrandLogo";
import { useCart } from "../cart/CartProvider";
import CompareButton from "../compare/CompareButton";
import { OfferTimer } from "../shop/Offer";
import EmiModal from "./EmiModal";

function Acc({ title, icon, open: start = false, children }: { title: string; icon?: ReactNode; open?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(start);
  return (
    <div className={`pd-acc ${open ? "open" : ""}`}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}>{icon}<span>{title}</span><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></button>
      {open && <div className="pd-acc-body">{children}</div>}
    </div>
  );
}

export default function BuyBox({ p, offer, variants, siblings, brand, bundle, brandCount }: {
  p: Product; offer?: string | null; variants: Product[]; siblings: Product[]; brand?: Brand; bundle?: Bundle; brandCount: number;
}) {
  const { add, setDrawer } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [fav, setFav] = useState(false);
  const [added, setAdded] = useState(false);
  const [emi, setEmi] = useState(false);
  const closeEmi = useCallback(() => setEmi(false), []);
  const [asked, setAsked] = useState(false);
  const [question, setQuestion] = useState("");
  const out = p.stock === "Out of stock";
  const left = stockQty(p);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <div className="pd-buy">
      {offer && (
        <div className="pd-offer">
          <span className="pd-offer-l"><svg viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9z" /></svg><span><b>{offer}</b><em>Offer ends in</em></span></span>
          <OfferTimer p={p} big />
        </div>
      )}
      <div className="pd-price">
        <p className="pd-note">All prices include VAT. 0% EMI from <b>{tk(Math.round(p.price / 12))}/mo</b> on 29 banks.</p>
        <div>
          {p.old && <span className="tt-save">Save {tk(p.old - p.price)} <em>-{Math.round((1 - p.price / p.old) * 100)}%</em></span>}
          <b>{tk(p.price)}</b>
          {p.old && <s>Was {tk(p.old)}</s>}
        </div>
      </div>
      <div className="pd-badges">
        {bundle && <Link href={`/bundles/${bundle.slug}`} className="pd-badge promo">+ Bundle deal: save {tk(bundle.save)}</Link>}
        {p.stock === "Pre-order" && <span className="pd-badge warn">Pre-order · ETA 7–10 days</span>}
        {p.stock === "In stock" && left <= 5 && <span className="pd-badge warn">Only {left} left in stock</span>}
        {p.condition !== "New" && <span className="pd-badge">{p.condition}</span>}
      </div>

      {(variants.length > 1 || siblings.length > 0) && (
        <div className="pd-variants">
          {variants.length > 1 && (
            <div>
              <span className="eyebrow">Choose variant</span>
              <div className="pd-chips">
                {variants.map((v) => (
                  <Link key={v.id} href={productHref(v)} className={v.id === p.id ? "on" : ""} scroll={false}>
                    {v.variant}<em>{tk(v.price)}</em>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {siblings.length > 0 && (
            <div>
              <span className="eyebrow">Other {p.brand} models</span>
              <div className="pd-chips">
                {siblings.map((s) => <Link key={s.id} href={productHref(s)}>{s.name.replace(p.brand + " ", "").split(" ").slice(0, 4).join(" ")}</Link>)}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="pd-cta">
        <div className="qty">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
          <input value={qty} inputMode="numeric" aria-label="Quantity" onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, "")); if (n > 0) setQty(Math.min(n, 20)); }} />
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">+</button>
        </div>
        <button className={`btn btn-red grow ${added ? "ok" : ""}`} disabled={out} onClick={() => { add(p.id, qty); setAdded(true); setDrawer(true); }}>
          {out ? "Out of stock" : added ? "Added to cart ✓" : "Add to cart →"}
        </button>
        <button className={`icon-btn fav-btn ${fav ? "on" : ""}`} onClick={() => setFav((f) => !f)} aria-pressed={fav} aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
        </button>
      </div>
      <div className="pd-cta2">
        <button className="btn btn-line" disabled={out} onClick={() => { add(p.id, qty); router.push("/checkout"); }}>Buy now</button>
        <CompareButton id={p.id} variant="text" />
      </div>

      <div className="pd-accs">
        <Acc title="Promotional information" open icon={<span className="pd-acc-ic">%</span>}>
          <ul>
            <li><b>0% EMI</b> on credit cards of 29 banks — {tk(Math.round(p.price / 12))}/mo for 12 months.</li>
            {p.old && <li>Online price saves you <b>{tk(p.old - p.price)}</b> (offer valid while stock lasts).</li>}
            {bundle && <li>Part of the <Link href={`/bundles/${bundle.slug}`}>{bundle.name}</Link> — buy together and save {bundle.pct}%.</li>}
            <li>Free assembly & testing when you build a PC with our <Link href="/pc-builder">PC Builder</Link>.</li>
          </ul>
          <button className="pd-more" onClick={() => setEmi(true)} aria-haspopup="dialog">View more <span>EMI plans &amp; monthly cost →</span></button>
        </Acc>
        <Acc title="Confirm availability">
          <p>{p.stock === "In stock" ? "Available now at our Multiplan Center showroom and online." : p.stock === "Pre-order" ? "Arriving in 7–10 days — pre-order to reserve one." : "Currently out of stock — call us for the next shipment date."}</p>
          <p>Call <a href="tel:+8801771833944"><b>01771-833944</b></a> (10am–8pm, Tuesday closed) to confirm before visiting.</p>
        </Acc>
        <Acc title="Ask a question">
          {asked ? <p className="note good">Thanks! Our team will answer within 24 hours — you&apos;ll see it under Questions.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); if (question.trim().length > 5) setAsked(true); }}>
              <textarea value={question} onChange={(e) => setQuestion(e.target.value)} rows={3} placeholder={`Ask about the ${p.brand} ${p.name.split(" ").slice(1, 3).join(" ")}…`} />
              <button className="btn btn-line" disabled={question.trim().length < 6}>Send question</button>
            </form>
          )}
        </Acc>
      </div>

      {brand && (
        <Link href={`/brands/${brand.slug}`} className="pd-brand">
          <BrandLogo b={brand} />
          <span><small>From this brand</small><b>{brand.name}</b><em>{brandCount} products</em></span>
          <span className="go">Browse all →</span>
        </Link>
      )}
      {emi && <EmiModal name={p.name} price={p.price} onClose={closeEmi} />}
    </div>
  );
}
