"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ORDERS_KEY, ORDER_STATUS, PAYMENTS, SHIPPING, type Order, type OrderStatus } from "@/lib/checkout";
import { tk } from "@/lib/data";
import { seedDemoOrders } from "@/lib/demoOrders";
import { useAuth } from "../auth/AuthProvider";
import UserAvatar, { toAvatar } from "../auth/UserAvatar";
import ProductCard from "../shop/ProductCard";
import { useWishlist } from "../wishlist/WishlistProvider";

export type Tab = "dashboard" | "orders" | "wishlist" | "payments" | "profile";

const TABS: [Exclude<Tab, "profile">, string, string][] = [
  ["dashboard", "Dashboard", '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'],
  ["orders", "Orders", '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>'],
  ["wishlist", "Wishlist", '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'],
  ["payments", "Payments", '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'],
];

const STATUSES: OrderStatus[] = ["pending", "processing", "completed", "cancelled"];
const statusOf = (o: Order): OrderStatus => o.status ?? "pending";
const pinKey = (email: string) => `ultratech-pin:${email.toLowerCase()}`;
const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const Ic = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: d }} />;

function readOrders(email: string): Order[] {
  try {
    const all: Order[] = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]");
    return all.filter((o) => o.email?.toLowerCase() === email.toLowerCase());
  } catch {
    return [];
  }
}

/** Updates one of this account's orders in the shared store (other accounts' orders are left alone). */
function patchOrder(email: string, id: string, patch: Partial<Order>) {
  try {
    const all: Order[] = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]");
    localStorage.setItem(ORDERS_KEY, JSON.stringify(all.map((o) => (o.id === id && o.email?.toLowerCase() === email.toLowerCase() ? { ...o, ...patch } : o))));
  } catch {}
}

function Ring({ status, count, total }: { status: OrderStatus; count: number; total: number }) {
  const pct = total ? Math.round((count / total) * 100) : 0;
  const C = 2 * Math.PI * 26;
  return (
    <div className={`ac-ring ${status}`}>
      <svg viewBox="0 0 64 64" aria-hidden>
        <circle cx="32" cy="32" r="26" className="trk" />
        <circle cx="32" cy="32" r="26" className="val" strokeDasharray={`${(C * pct) / 100} ${C}`} />
      </svg>
      <span className="num"><b>{count}</b><small>{pct}%</small></span>
      <p>{ORDER_STATUS[status]}</p>
    </div>
  );
}

function Status({ s }: { s: OrderStatus }) {
  return <span className={`ac-pill ${s}`}>{ORDER_STATUS[s]}</span>;
}

function OrderList({ orders, onCancel, empty }: { orders: Order[]; onCancel?: (id: string) => void; empty: string }) {
  if (!orders.length) return <p className="ac-muted">{empty}</p>;
  return (
    <ul className="ac-orders">
      {orders.map((o) => (
        <li key={o.id}>
          <div className="ac-o-top">
            <p><b>{o.id}</b><span>{date(o.date)} · {o.items.reduce((s, i) => s + i.qty, 0)} item(s)</span></p>
            <Status s={statusOf(o)} />
            <b className="ac-o-tot">{tk(o.total)}</b>
          </div>
          <p className="ac-o-items">{o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</p>
          <div className="ac-o-meta">
            <span>{SHIPPING[o.ship]?.label ?? "Pickup from store"}</span>
            <span>{PAYMENTS[o.pay].label}</span>
            {onCancel && statusOf(o) === "pending" && <button onClick={() => onCancel(o.id)}>Cancel order</button>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function AccountView({ initialTab = "dashboard" }: { initialTab?: Tab }) {
  const { user, ready, signIn, signOut } = useAuth();
  const wish = useWishlist();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [orders, setOrders] = useState<Order[]>([]);
  const [pinSet, setPinSet] = useState(false);
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState({ a: "", b: "", err: "" });
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const [photoErr, setPhotoErr] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // signed out → send to login, which comes back to this exact tab (e.g. Track Order → ?tab=orders) once signed in
  useEffect(() => {
    if (ready && !user) router.replace(`/login?next=${encodeURIComponent(location.pathname + location.search)}`);
  }, [ready, user, router]);

  useEffect(() => {
    if (!user) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setOrders(readOrders(user.email));
    setName(user.name);
    try { setPinSet(!!localStorage.getItem(pinKey(user.email))); } catch {}
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [user]);

  const go = (t: Tab) => {
    setTab(t);
    window.history.replaceState(null, "", t === "dashboard" ? "/account" : `/account?tab=${t}`);
  };

  if (!ready || !user) return <div className="wrap ac-page" />;

  const count = (s: OrderStatus) => orders.filter((o) => statusOf(o) === s).length;
  const spent = orders.filter((o) => statusOf(o) !== "cancelled").reduce((s, o) => s + o.total, 0);
  const unpaid = orders.filter((o) => !o.paid && o.pay === "online" && statusOf(o) !== "cancelled");

  const refresh = () => setOrders(readOrders(user.email));
  const cancel = (id: string) => { patchOrder(user.email, id, { status: "cancelled" }); refresh(); };
  const pay = (id: string) => { patchOrder(user.email, id, { paid: true, status: "processing" }); refresh(); };

  const savePin = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin.a)) return setPin((p) => ({ ...p, err: "PIN must be exactly 4 digits" }));
    if (pin.a !== pin.b) return setPin((p) => ({ ...p, err: "PINs don't match" }));
    // Demo only: stored in this browser, like the rest of the session.
    try { localStorage.setItem(pinKey(user.email), pin.a); } catch {}
    setPinSet(true);
    setPinOpen(false);
    setPin({ a: "", b: "", err: "" });
  };

  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return;
    signIn({ ...user, name: name.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const pickPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // let the same file be picked again
    if (!file) return;
    setPhotoErr("");
    setPhotoBusy(true);
    try {
      signIn({ ...user, avatar: await toAvatar(file) });
    } catch (err) {
      setPhotoErr(err instanceof Error ? err.message : "Couldn't use that image.");
    }
    setPhotoBusy(false);
  };
  const addDemo = () => { seedDemoOrders(user.name, user.email); refresh(); };
  const demoBtn = !orders.length && <button type="button" className="btn btn-line ac-cta" onClick={addDemo}>Load demo orders</button>;
  const removePhoto = () => signIn({ name: user.name, email: user.email });
  const choosePhoto = () => fileRef.current?.click();

  const logout = () => { signOut(); router.push("/"); };

  return (
    <div className="wrap ac-page">
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Account</b></nav>

      <section className="ac-card ac-head">
        <div className="ac-who">
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
          <button type="button" className="ac-av-btn" onClick={choosePhoto} aria-label={user.avatar ? "Change profile photo" : "Add profile photo"} title={user.avatar ? "Change photo" : "Add photo"}>
            <UserAvatar user={user} className="ac-av" />
            <span className="ac-cam">{photoBusy ? <span className="spin" /> : <Ic d='<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>' />}</span>
          </button>
          <p><b>{user.name}</b><span>{user.email}</span></p>
          <div className="ac-head-btns">
            <button className={`ac-chip ${tab === "profile" ? "on" : ""}`} onClick={() => go("profile")}><Ic d='<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>' />Profile</button>
            <button className="ac-chip" onClick={logout}><Ic d='<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>' />Logout</button>
          </div>
        </div>
        <nav className="ac-tabs" role="tablist">
          {TABS.map(([k, label, d]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => go(k)}><Ic d={d} />{label}</button>
          ))}
        </nav>
      </section>

      <div className="ac-grid">
        <div className="ac-main">
          {tab === "dashboard" && (
            <>
              <section className="ac-card">
                <div className="ac-h"><h2>Order status</h2><button onClick={() => go("orders")}>View orders</button></div>
                <div className="ac-totals"><span>Total orders <b>{orders.length}</b></span><span>Total spent <b className="red">{tk(spent)}</b></span></div>
                <div className="ac-rings">{STATUSES.map((s) => <Ring key={s} status={s} count={count(s)} total={orders.length} />)}</div>
              </section>

              <section className="ac-card">
                <div className="ac-h"><h2>Recent orders</h2><button onClick={() => go("orders")}>See all</button></div>
                <OrderList orders={orders.slice(0, 3)} empty="No orders yet. Place your first order from the shop." />
                {demoBtn}
              </section>

              <div className="ac-tiles">
                <button className="ac-tile" onClick={() => go("payments")}>
                  <Ic d='<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>' />
                  <span>Pay now</span>{unpaid.length > 0 && <em>{unpaid.length}</em>}
                </button>
                <button className="ac-tile" onClick={() => go("wishlist")}>
                  <Ic d={TABS[2][2]} />
                  <span>Wishlist</span>{wish.ids.length > 0 && <em>{wish.ids.length}</em>}
                </button>
              </div>
            </>
          )}

          {tab === "orders" && (
            <section className="ac-card">
              <div className="ac-h"><h2>My orders</h2><span className="ac-muted">{orders.length} total</span></div>
              <OrderList orders={orders} onCancel={cancel} empty="No orders yet. Place your first order from the shop." />
              {!orders.length && <div className="ac-ctas"><Link href="/all" className="btn btn-red">Start shopping</Link>{demoBtn}</div>}
            </section>
          )}

          {tab === "wishlist" && (
            <section className="ac-card">
              <div className="ac-h"><h2>Wishlist</h2>{wish.ids.length > 0 && <span className="ac-muted">{wish.ids.length} saved</span>}</div>
              {/* the same cards as the shop: tap ♡ to remove, or add straight to the cart */}
              {!wish.ready ? null : wish.products.length ? (
                <div className="grid ac-wish">{wish.products.map((p) => <ProductCard key={p.id} p={p} />)}</div>
              ) : (
                <div className="ac-empty">
                  <Ic d={TABS[2][2]} />
                  <b>Your wishlist is empty</b>
                  <p>Tap the ♡ on any product to save it here.</p>
                  <Link href="/all" className="btn btn-red">Browse products</Link>
                </div>
              )}
            </section>
          )}

          {tab === "payments" && (
            <section className="ac-card">
              <div className="ac-h"><h2>Payments</h2></div>
              {!orders.length ? <p className="ac-muted">No payments yet.</p> : (
                <ul className="ac-pays">
                  {orders.map((o) => {
                    const due = !o.paid && o.pay === "online" && statusOf(o) !== "cancelled";
                    return (
                      <li key={o.id}>
                        <p><b>{o.id}</b><span>{date(o.date)} · {PAYMENTS[o.pay].label}</span></p>
                        <b>{tk(o.total)}</b>
                        {statusOf(o) === "cancelled" ? <span className="ac-pill cancelled">Cancelled</span>
                          : o.paid ? <span className="ac-pill completed">Paid</span>
                          : due ? <button className="btn btn-red ac-pay" onClick={() => pay(o.id)}>Pay now</button>
                          : <span className="ac-pill pending">Pay on delivery</span>}
                      </li>
                    );
                  })}
                </ul>
              )}
              <p className="ac-note">This is a demo store — &ldquo;Pay now&rdquo; marks the order paid without taking any payment.</p>
            </section>
          )}

          {tab === "profile" && (
            <section className="ac-card">
              <div className="ac-h"><h2>Account profile</h2></div>
              <div className="ac-photo">
                <UserAvatar user={user} className="ac-av-lg" />
                <div>
                  <b>Profile photo</b>
                  <p className="ac-muted">JPG, PNG or WebP, up to 5 MB. It&apos;s cropped to a square.</p>
                  <div className="ac-photo-btns">
                    <button type="button" className="btn btn-red" onClick={choosePhoto} disabled={photoBusy}>{user.avatar ? "Change photo" : "Upload photo"}</button>
                    {user.avatar && <button type="button" className="btn btn-line" onClick={removePhoto}>Remove</button>}
                  </div>
                  {photoErr && <small className="ac-err" role="alert">{photoErr}</small>}
                </div>
              </div>
              <form className="ac-form" onSubmit={saveProfile}>
                <label><span>Full name</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
                <label><span>Email</span><input value={user.email} disabled /></label>
                <div className="ac-form-btns">
                  <button className="btn btn-red" disabled={name.trim().length < 2 || name.trim() === user.name}>Save changes</button>
                  {saved && <span className="ac-ok">Saved</span>}
                </div>
              </form>
            </section>
          )}
        </div>

        <aside className="ac-side">
          <section className="ac-card">
            <div className="ac-h"><h3>Login PIN</h3><span className={`ac-pill ${pinSet ? "completed" : "pending"}`}>{pinSet ? "Set" : "Not set"}</span></div>
            <p className="ac-muted">
              {pinSet ? "Your 4-digit PIN is set. You can change it any time." : <>Your {user.email} is verified — set a 4-digit PIN to login faster.</>}
            </p>
            {pinOpen ? (
              <form className="ac-pin" onSubmit={savePin}>
                <input value={pin.a} onChange={(e) => setPin({ ...pin, a: e.target.value.replace(/\D/g, "").slice(0, 4), err: "" })} inputMode="numeric" type="password" placeholder="New PIN" aria-label="New PIN" autoFocus />
                <input value={pin.b} onChange={(e) => setPin({ ...pin, b: e.target.value.replace(/\D/g, "").slice(0, 4), err: "" })} inputMode="numeric" type="password" placeholder="Confirm PIN" aria-label="Confirm PIN" />
                {pin.err && <small role="alert">{pin.err}</small>}
                <div><button type="button" className="btn btn-line" onClick={() => setPinOpen(false)}>Cancel</button><button className="btn btn-red">Save PIN</button></div>
              </form>
            ) : (
              <button className="btn btn-red ac-full" onClick={() => setPinOpen(true)}>
                <Ic d='<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 12h.01M11 12h.01M15 12h.01"/>' />{pinSet ? "Change PIN" : "Set PIN"}
              </button>
            )}
          </section>

          <section className="ac-card">
            <h3>Need help?</h3>
            <p className="ac-muted">Track deliveries, request QC photos, or open a support ticket.</p>
            <div className="ac-links">
              <button onClick={() => go("profile")}>Account profile</button>
              <Link href="/help">Help center</Link>
              <Link href="/contact-us">Contact support</Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
