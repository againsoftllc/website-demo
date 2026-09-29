"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { COUPONS, EMI_BANKS, EMI_MIN, EMI_MONTHS, GIFTS, ORDERS_KEY, PAYMENTS, REGIONS, SHIPPING, discountFor, type Order, type PayKey, type ShipKey } from "@/lib/checkout";
import { tk } from "@/lib/data";
import { useAuth } from "../auth/AuthProvider";
import { useCart } from "../cart/CartProvider";
import LineArt from "../cart/LineArt";
import Qty from "../cart/Qty";
import Together from "./Together";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;

function Field({ label, error, req = true, children }: { label: string; error?: string; req?: boolean; children: ReactNode }) {
  return (
    <label className={`co-f ${error ? "err" : ""}`}>
      <span>{label}{req && <i>*</i>}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

function Card({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`co-card ${className}`}><h2>{title}</h2>{children}</section>;
}

export default function CheckoutView({ initialCoupon, initialShip }: { initialCoupon?: string; initialShip?: ShipKey }) {
  const { lines, subtotal, remove, clear, ready } = useCart();
  const { user } = useAuth();

  const [f, setF] = useState({ first: "", last: "", email: "", phone: "", address: "", area: "", region: "Dhaka", same: true, dAddress: "", dArea: "", dRegion: "Dhaka" });
  const [ship, setShip] = useState<ShipKey>(initialShip ?? "dhaka");
  const [pay, setPay] = useState<PayKey>("online");
  const [emiBank, setEmiBank] = useState(EMI_BANKS[0]);
  const [emiMonths, setEmiMonths] = useState(12);
  const [couponIn, setCouponIn] = useState(initialCoupon ?? "");
  const [coupon, setCoupon] = useState(initialCoupon ?? "");
  const [giftIn, setGiftIn] = useState("");
  const [gift, setGift] = useState("");
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; text: string } | null>(initialCoupon ? { ok: true, text: `${initialCoupon} applied from your cart` } : null);
  const [comment, setComment] = useState("");
  const [agree, setAgree] = useState({ privacy: false, terms: false });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);

  // prefill from the signed-in account once it's known
  useEffect(() => {
    if (!user) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setF((o) => ({ ...o, first: o.first || user.name.split(" ")[0], last: o.last || user.name.split(" ").slice(1).join(" "), email: o.email || user.email }));
  }, [user]);

  const set = (k: keyof typeof f) => (v: string | boolean) => { setF((o) => ({ ...o, [k]: v })); setErrs((e) => ({ ...e, [k]: "" })); };

  // delivery rules: in-city delivery and cash on delivery only inside Dhaka; EMI needs a minimum
  const region = f.same ? f.region : f.dRegion;
  const inDhaka = region === "Dhaka";
  const shipEff: ShipKey = ship === "dhaka" && !inDhaka ? "outside" : ship;
  const codOk = shipEff !== "outside";
  const emiOk = subtotal >= EMI_MIN;
  const payEff: PayKey = (pay === "cod" && !codOk) || (pay === "emi" && !emiOk) ? "online" : pay;

  const discount = discountFor(subtotal, coupon);
  const giftAmt = gift ? Math.min(GIFTS[gift] ?? 0, subtotal - discount) : 0;
  const shipFee = SHIPPING[shipEff].fee;
  const total = Math.max(0, subtotal - discount - giftAmt) + shipFee;
  const saved = lines.reduce((s, l) => s + ((l.product?.old ?? l.bundle?.total ?? l.price) - l.price) * l.qty, 0) + discount + giftAmt;

  const applyCoupon = () => {
    const c = couponIn.trim().toUpperCase();
    if (!c) return;
    if (COUPONS[c]) { setCoupon(c); setCodeMsg({ ok: true, text: `${c} applied — ${COUPONS[c]}% off` }); }
    else { setCoupon(""); setCodeMsg({ ok: false, text: "That coupon isn't valid. Try ULTRA10." }); }
  };
  const applyGift = () => {
    const c = giftIn.trim().toUpperCase();
    if (!c) return;
    if (GIFTS[c]) { setGift(c); setCodeMsg({ ok: true, text: `Gift certificate ${c} applied — ${tk(GIFTS[c])} off` }); }
    else { setGift(""); setCodeMsg({ ok: false, text: "That gift certificate isn't valid. Try GIFT500." }); }
  };

  const confirm = () => {
    const e: Record<string, string> = {};
    if (f.first.trim().length < 2) e.first = "Enter your first name";
    if (!EMAIL.test(f.email.trim())) e.email = "Enter a valid email";
    if (!BD_PHONE.test(f.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid mobile number, e.g. 01712345678";
    if (shipEff !== "pickup") {
      if (f.address.trim().length < 6) e.address = "Enter your full address";
      if (!f.same && f.dAddress.trim().length < 6) e.dAddress = "Enter the delivery address";
    }
    if (!agree.privacy || !agree.terms) e.agree = "Please accept the Privacy Policy and Terms & Conditions";
    setErrs(e);
    if (Object.keys(e).length) {
      document.querySelector(".co-f.err, .co-agree.err")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setBusy(true);
    setTimeout(() => {
      const order: Order = {
        id: `UT-${Date.now().toString(36).toUpperCase().slice(-6)}`,
        date: new Date().toISOString(),
        name: `${f.first} ${f.last}`.trim(),
        phone: f.phone,
        total,
        items: lines.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
        ship: shipEff,
        pay: payEff,
      };
      try { localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]")].slice(0, 20))); } catch {}
      clear();
      setPlaced(order);
      setBusy(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };

  const exclude = useMemo(() => lines.flatMap((l) => (l.product ? [l.product.id] : l.bundle ? l.bundle.items.map((p) => p.id) : [])), [lines]);
  const cats = useMemo(() => [...new Set(lines.flatMap((l) => (l.product ? [l.product.cat] : l.bundle ? l.bundle.items.map((p) => p.cat) : ["processor"])))], [lines]);

  if (!ready) return <div className="wrap co-page" />;

  if (placed) {
    return (
      <div className="wrap co-page">
        <div className="co-done">
          <span className="co-tick"><svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7" /></svg></span>
          <span className="eyebrow">Order received</span>
          <h1>Thank you, {placed.name.split(" ")[0]}!</h1>
          <p>Your order <b>{placed.id}</b> has been placed. Our team will call <b>{placed.phone}</b> within 12 working hours to confirm.</p>
          <ul>
            {placed.items.map((i) => <li key={i.name}><span>{i.qty} × {i.name}</span><b>{tk(i.price * i.qty)}</b></li>)}
            <li className="tot"><span>Total · {PAYMENTS[placed.pay].label} · {SHIPPING[placed.ship].label}</span><b>{tk(placed.total)}</b></li>
          </ul>
          <p className="co-demo">This is a demo store — no payment was taken.</p>
          <div className="co-done-btns"><Link href="/" className="btn btn-line">Back to home</Link><Link href="/category/all" className="btn btn-red">Continue shopping</Link></div>
        </div>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="wrap co-page">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/cart">Shopping Cart</Link><span>/</span><b>Checkout</b></nav>
        <div className="empty big">
          <svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6" /></svg>
          <b>Your cart is empty</b>
          <p>Add some products before checking out.</p>
          <Link href="/category/all" className="btn btn-red">Browse products</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="wrap co-page">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/cart">Shopping Cart</Link><span>/</span><b>Checkout</b></nav>

        <div className="co-notice" role="note">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>
          <p>ঢাকার বাইরে কুরিয়ারে ডেলিভারি পেতে নির্দিষ্ট পরিমাণ অগ্রিম পরিশোধ করতে হবে। কুরিয়ার খরচ ক্রেতা বহন করবে। প্রোডাক্ট ডেলিভারি পাওয়ার পর চেক এবং আনবক্সিং ভিডিও করার অনুরোধ করা হলো। কোন সমস্যা হলে ১২ ঘন্টার মধ্যে হটলাইনে ফোন করুন। <b>(ঢাকার বাইরে &apos;ক্যাশ অন ডেলিভারি&apos; প্রযোজ্য নয়।)</b></p>
        </div>

        <div className="shop-head co-head">
          <div><span className="eyebrow">Almost there</span><h1>Quick Checkout</h1></div>
          <ol className="co-steps"><li className="done">Cart</li><li className="on">Details &amp; payment</li><li>Confirmation</li></ol>
        </div>

        <div className="co-grid">
          <div className="co-left">
            <Card title="Your personal details">
              <div className="co-2">
                <Field label="First name" error={errs.first}><input value={f.first} onChange={(e) => set("first")(e.target.value)} placeholder="First name" autoComplete="given-name" /></Field>
                <Field label="Last name" req={false}><input value={f.last} onChange={(e) => set("last")(e.target.value)} placeholder="Last name" autoComplete="family-name" /></Field>
              </div>
              <Field label="E-mail" error={errs.email}><input value={f.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@example.com" inputMode="email" autoComplete="email" /></Field>
              <Field label="Telephone" error={errs.phone}><input value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" /></Field>
              {!user && <p className="co-hint">Have an account? <Link href="/login">Log in</Link> to fill this in faster.</p>}
            </Card>

            <Card title="Billing address">
              <Field label="Address" error={errs.address} req={shipEff !== "pickup"}><input value={f.address} onChange={(e) => set("address")(e.target.value)} placeholder="House, road, area" autoComplete="street-address" /></Field>
              <div className="co-2">
                <Field label="City / Area" req={false}><input value={f.area} onChange={(e) => set("area")(e.target.value)} placeholder="e.g. Dhanmondi" /></Field>
                <Field label="Region / State"><select value={f.region} onChange={(e) => set("region")(e.target.value)}>{REGIONS.map((r) => <option key={r}>{r}</option>)}</select></Field>
              </div>
              <label className="agree"><input type="checkbox" checked={f.same} onChange={(e) => set("same")(e.target.checked)} /><span className="box" /><span>My delivery and billing addresses are the same.</span></label>
              {!f.same && (
                <div className="co-delivery">
                  <h3>Delivery address</h3>
                  <Field label="Address" error={errs.dAddress}><input value={f.dAddress} onChange={(e) => set("dAddress")(e.target.value)} placeholder="House, road, area" /></Field>
                  <div className="co-2">
                    <Field label="City / Area" req={false}><input value={f.dArea} onChange={(e) => set("dArea")(e.target.value)} /></Field>
                    <Field label="Region / State"><select value={f.dRegion} onChange={(e) => set("dRegion")(e.target.value)}>{REGIONS.map((r) => <option key={r}>{r}</option>)}</select></Field>
                  </div>
                </div>
              )}
            </Card>

            <div className="co-trust">
              <span><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>SSL secured checkout</span>
              <span><svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" /></svg>100% genuine, official warranty</span>
              <span><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>12-hour issue reporting</span>
            </div>
          </div>

          <div className="co-right">
            <div className="co-pair">
              <Card title="Shipping method">
                {(Object.keys(SHIPPING) as ShipKey[]).map((k) => {
                  const off = k === "dhaka" && !inDhaka;
                  return (
                    <label key={k} className={`co-opt ${shipEff === k ? "on" : ""} ${off ? "off" : ""}`}>
                      <input type="radio" name="ship" checked={shipEff === k} disabled={off} onChange={() => setShip(k)} />
                      <i />
                      <span><b>{SHIPPING[k].label}{SHIPPING[k].fee ? ` — ${tk(SHIPPING[k].fee)}` : " — Free"}</b>
                        <small>{off ? "Only for addresses in Dhaka" : `${SHIPPING[k].eta} · ${SHIPPING[k].note}`}</small></span>
                    </label>
                  );
                })}
              </Card>
              <Card title="Payment method">
                {(Object.keys(PAYMENTS) as PayKey[]).map((k) => {
                  const off = (k === "cod" && !codOk) || (k === "emi" && !emiOk);
                  return (
                    <label key={k} className={`co-opt ${payEff === k ? "on" : ""} ${off ? "off" : ""}`}>
                      <input type="radio" name="pay" checked={payEff === k} disabled={off} onChange={() => setPay(k)} />
                      <i />
                      <span><b>{PAYMENTS[k].label}</b>
                        <small>{k === "cod" && !codOk ? "Not available outside Dhaka" : k === "emi" && !emiOk ? `Orders over ${tk(EMI_MIN)}` : PAYMENTS[k].hint}</small></span>
                    </label>
                  );
                })}
              </Card>
            </div>

            <Card title="Coupon / voucher / reward">
              <div className="co-codes">
                <label><span>Coupon code</span>
                  <div className="inline"><input value={couponIn} onChange={(e) => setCouponIn(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applyCoupon()} placeholder="Enter your coupon here" /><button className="btn btn-red" onClick={applyCoupon}>Apply</button></div>
                </label>
                <label><span>Gift certificate</span>
                  <div className="inline"><input value={giftIn} onChange={(e) => setGiftIn(e.target.value)} onKeyDown={(e) => e.key === "Enter" && applyGift()} placeholder="Enter your gift certificate code" /><button className="btn btn-red" onClick={applyGift}>Apply</button></div>
                </label>
              </div>
              {codeMsg && <p className={`note ${codeMsg.ok ? "good" : "bad"}`}>{codeMsg.text}</p>}
            </Card>

            <Card title="Shopping cart" className="co-cart">
              <div className="co-table" role="table" aria-label="Items in your order">
                <div className="co-tr co-th" role="row"><span>Image</span><span>Product name</span><span>Type</span><span>Quantity</span><span>Unit price</span><span>Total</span></div>
                {lines.map((l) => (
                  <div key={l.key} className="co-tr" role="row">
                    <Link href={l.href} className="thumb"><LineArt line={l} /></Link>
                    <span className="co-name"><Link href={l.href}>{l.name}</Link>
                      {l.product?.old && <em>Offer: save {tk((l.product.old - l.price) * l.qty)}</em>}
                      {l.bundle && <em>Offer: bundle saves {tk(l.bundle.save * l.qty)}</em>}
                      {l.bundle?.gifts && <em>Free gift{l.bundle.gifts.length > 1 ? "s" : ""}: {l.bundle.gifts.map((g) => `${l.qty > 1 ? `${l.qty} × ` : ""}${g.name}`).join(" + ")}</em>}</span>
                    <span className="co-type">{l.label}</span>
                    <span className="co-qty"><Qty id={l.key} qty={l.qty} /><button className="rm" onClick={() => remove(l.key)} aria-label={`Remove ${l.name}`}><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg></button></span>
                    <span className="co-unit">{tk(l.price)}</span>
                    <b className="co-line">{tk(l.price * l.qty)}</b>
                  </div>
                ))}
              </div>
              <div className="co-sum">
                <div><span>Sub-total</span><span>{tk(subtotal)}</span></div>
                {discount > 0 && <div className="disc"><span>Coupon ({coupon})</span><span>−{tk(discount)}</span></div>}
                {giftAmt > 0 && <div className="disc"><span>Gift certificate ({gift})</span><span>−{tk(giftAmt)}</span></div>}
                <div><span>{SHIPPING[shipEff].label}</span><span>{shipFee ? tk(shipFee) : "Free"}</span></div>
                <div className="tot"><span>Total</span><b>{tk(total)}</b></div>
                {saved > 0 && <p className="co-saved">You&apos;re saving {tk(saved)} on this order</p>}
              </div>
            </Card>

            <Card title="Payment details">
              {payEff === "online" && (
                <div className="co-paydetail">
                  <p>After confirming, you&apos;ll be redirected to <b>SSLCOMMERZ</b> to pay {tk(total)} securely.</p>
                  <div className="pays"><i style={{ color: "#E2136E" }}>bKash</i><i style={{ color: "#EC1C24" }}>Nagad</i><i style={{ color: "#8C3494" }}>Rocket</i><i style={{ color: "#1A1F71" }}>VISA</i><i style={{ color: "#EB001B" }}>Mastercard</i><i style={{ color: "#2E77BC" }}>AMEX</i><i>DBBL Nexus</i></div>
                </div>
              )}
              {payEff === "cod" && <p className="co-paydetail">Pay <b>{tk(total)}</b> in cash when your order arrives. Please check the product and record an unboxing video before paying.</p>}
              {payEff === "emi" && (
                <div className="co-paydetail co-emi">
                  <label><span>Bank</span><select value={emiBank} onChange={(e) => setEmiBank(e.target.value)}>{EMI_BANKS.map((b) => <option key={b}>{b}</option>)}</select></label>
                  <label><span>Tenure</span><select value={emiMonths} onChange={(e) => setEmiMonths(+e.target.value)}>{EMI_MONTHS.map((m) => <option key={m} value={m}>{m} months</option>)}</select></label>
                  <p>≈ <b>{tk(Math.ceil(total / emiMonths))}/month</b> for {emiMonths} months at 0% interest on your {emiBank} credit card.</p>
                </div>
              )}
              {shipEff === "outside" && <p className="co-hint warn">Outside Dhaka: a delivery-charge advance of {tk(shipFee)} is required before dispatch.</p>}
            </Card>

            <Card title="Confirm your order">
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Add comments about your order (optional)" rows={4} />
              <div className={`co-agree ${errs.agree ? "err" : ""}`}>
                <label className="agree"><input type="checkbox" checked={agree.privacy} onChange={(e) => { setAgree({ ...agree, privacy: e.target.checked }); setErrs((x) => ({ ...x, agree: "" })); }} /><span className="box" /><span>I have read and agree to the <Link href="/privacy" target="_blank">Privacy Policy</Link></span></label>
                <label className="agree"><input type="checkbox" checked={agree.terms} onChange={(e) => { setAgree({ ...agree, terms: e.target.checked }); setErrs((x) => ({ ...x, agree: "" })); }} /><span className="box" /><span>I have read and agree to the <Link href="/terms" target="_blank">Terms &amp; Conditions</Link></span></label>
                {errs.agree && <small role="alert">{errs.agree}</small>}
              </div>
              <button className="btn btn-red co-confirm" onClick={confirm} disabled={busy}>
                {busy ? <span className="spin" /> : <>Confirm order · {tk(total)}</>}
              </button>
            </Card>
          </div>
        </div>
      </div>
      <Together cats={cats} exclude={exclude} />
    </>
  );
}
