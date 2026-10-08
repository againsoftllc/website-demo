"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { SLOTS, clash, pickedIn, slotByKey, type Slot, type SlotKey, type Tab } from "@/lib/builder";
import { ic, tk } from "@/lib/data";
import { numId, productHref, stockClass, type Product } from "@/lib/products";
import { lockScroll } from "@/lib/scrollLock";
import { productsInCategory } from "@/lib/shop/api";
import CompareButton from "../compare/CompareButton";
import ProductArt from "../shop/ProductArt";
import SlotArt from "./SlotArt";
import type { BuilderApi } from "./PcBuilder";

const SORTS = [["popular", "Most popular"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["discount", "Biggest discount"]] as const;
type Sort = (typeof SORTS)[number][0];

export type View = "list" | "grid";

/* a slot's products: its whole store category from the catalogue API, loaded once per visit */
const slotCache = new Map<string, Promise<Product[]>>();
function loadSlot(s: Slot) {
  let req = slotCache.get(s.cat);
  if (!req) {
    req = productsInCategory(s.cat);
    req.catch(() => slotCache.delete(s.cat));
    slotCache.set(s.cat, req);
  }
  return req.then((items) => (s.only ? items.filter(s.only) : items));
}

// stable pseudo-popularity so "Most popular" isn't just catalogue order
const pop = (p: Product) => (Math.sin(numId(p) * 12.9898) * 43758.5453) % 1;

export default function Picker({ api, tab, slot, setSlot, view, setView }: {
  api: BuilderApi; tab: Exclude<Tab, "overview">; slot: SlotKey; setSlot: (k: SlotKey) => void; view: View; setView: (v: View) => void;
}) {
  const { build, choose, setQty, drop } = api;
  const s = slotByKey.get(slot)!;
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("popular");
  const [filters, setFilters] = useState(false);
  const [brand, setBrand] = useState("");
  const [inStock, setInStock] = useState(false);
  const [compatOnly, setCompatOnly] = useState(true);

  const [loaded, setLoaded] = useState<{ cat: string; items: Product[] } | null>(null);
  useEffect(() => {
    let live = true;
    loadSlot(s).then((items) => live && setLoaded({ cat: s.cat, items }), () => live && setLoaded({ cat: s.cat, items: [] }));
    return () => { live = false; };
  }, [s]);
  const loading = loaded?.cat !== s.cat;
  const all = useMemo(() => (loading ? [] : loaded!.items), [loading, loaded]);
  const brands = [...new Set(all.map((p) => p.brand))].sort();
  const rows = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const r = all
      .filter((p) => words.every((w) => `${p.name} ${p.spec}`.toLowerCase().includes(w)))
      .filter((p) => (!brand || p.brand === brand) && (!inStock || p.stock === "In stock"))
      .map((p) => ({ p, why: clash(build, slot, p) }));
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      popular: (a, b) => +(b.stock === "In stock") - +(a.stock === "In stock") || pop(b) - pop(a),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      discount: (a, b) => (b.old ? 1 - b.price / b.old : 0) - (a.old ? 1 - a.price / a.old : 0),
    };
    return r.sort((a, b) => +!!a.why - +!!b.why || by[sort](a.p, b.p));
  }, [all, q, brand, inStock, sort, build, slot]);
  const hidden = rows.filter((r) => r.why).length;
  const shown = compatOnly ? rows.filter((r) => !r.why) : rows;
  const chosen = new Set((build[slot] ?? []).map((x) => x.id));
  const active = (brand ? 1 : 0) + (inStock ? 1 : 0) + (compatOnly ? 0 : 1);
  const clearFilters = () => { setBrand(""); setInStock(false); setCompatOnly(true); };

  // the filter drawer: Escape closes it, the page behind doesn't scroll
  useEffect(() => {
    if (!filters) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFilters(false);
    window.addEventListener("keydown", onKey);
    const unlock = lockScroll();
    return () => { window.removeEventListener("keydown", onKey); unlock(); };
  }, [filters]);

  return (
    <div className="pkr">
      <aside className="pk-slots">
        {SLOTS.filter((x) => x.tab === tab).map((x) => {
          const picks = pickedIn(build, x.key);
          const bg = picks[0]?.product.image;
          return (
            <div key={x.key} className={`pk-card ${x.key === slot ? "on" : ""} ${picks.length ? "has chosen" : ""}`}>
              {bg && <span className="pk-bg" style={{ backgroundImage: `url(${bg})` }} aria-hidden />}
              {picks.length ? (
                // the card becomes the chosen part(s): photo, name, price, (quantity), remove — the first row carries the slot title
                picks.map(({ product: p, qty }, i) => (
                  <div key={p.id} className={`pk-chosen ${i ? "more" : ""}`}>
                    <button className="pk-head" onClick={() => setSlot(x.key)} aria-label={`${x.label}: ${p.name}, ${tk(p.price)}`}>
                      <span className="pk-thumb"><ProductArt p={p} /></span>
                      <span>
                        {i === 0 && <b>{x.label}{picks.length > 1 && <span className="pk-n" title={`${picks.length} selected`}>{picks.length}</span>}</b>}
                        <span className="pk-cname" title={p.name}>{p.name}</span>
                        <em>{tk(p.price)}{x.multi && <i> each</i>}</em>
                      </span>
                    </button>
                    {x.multi && (
                      <select value={qty} onChange={(e) => setQty(x.key, p.id, +e.target.value)} aria-label={`Quantity of ${p.name}`}>
                        {Array.from({ length: x.key === "memory" ? 4 : 8 }, (_, n) => <option key={n + 1}>{n + 1}</option>)}
                      </select>
                    )}
                    <button className="rm" aria-label={`Remove ${p.name}`} onClick={() => drop(x.key, p.id)}><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></svg></button>
                  </div>
                ))
              ) : (
                <button className="pk-head" onClick={() => setSlot(x.key)}>
                  <SlotArt slot={x} size={56} />
                  <span><b>{x.label}</b><small>Please select</small></span>
                </button>
              )}
            </div>
          );
        })}
      </aside>

      <section className="pk-main">
        <div className="pk-top">
          <div className="pk-title">
            <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: ic[s.icon] }} />
            <b>{s.label}</b><span className="n">{all.length}</span>
          </div>
          <label className="pk-q">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Quick filter" aria-label={`Filter ${s.label}`} />
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </label>
          <div className="pk-view" role="group" aria-label="Layout">
            <button className={view === "list" ? "on" : ""} aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="List view" title="List view">
              <svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>
            </button>
            <button className={view === "grid" ? "on" : ""} aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="Grid view" title="Grid view">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
            </button>
          </div>
          <button className={`btn btn-line pk-fbtn ${active ? "on" : ""}`} onClick={() => setFilters(true)} aria-haspopup="dialog" aria-expanded={filters}>
            <svg viewBox="0 0 24 24"><path d="M3 5h18M6 12h12M10 19h4" /></svg>Filter{active > 0 && <span>{active}</span>}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
            {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>


        {hidden > 0 && (
          <div className="pk-compat">
            <svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" /></svg>
            {compatOnly ? <>{hidden} part{hidden > 1 ? "s" : ""} hidden because they don&apos;t fit your build.</> : <>Showing {hidden} incompatible part{hidden > 1 ? "s" : ""}.</>}
            <button onClick={() => setCompatOnly((c) => !c)}>{compatOnly ? "Show all" : "Hide incompatible"}</button>
          </div>
        )}

        <ul className={`pk-list ${view}`}>
          {shown.map(({ p, why }) => {
            const on = chosen.has(numId(p));
            const out = p.stock === "Out of stock";
            return (
              <li key={p.id} className={`pk-row ${on ? "on" : ""} ${why ? "bad" : ""}`}>
                <span className="pk-img"><ProductArt p={p} /></span>
                <div className="pk-info">
                  <h3><a href={productHref(p)} target="_blank" rel="noreferrer">{p.name}</a></h3>
                  <div className="pk-tags"><span>{p.brand}</span>{p.spec.split(" · ").map((t) => <span key={t}>{t}</span>)}</div>
                  {why && <p className="pk-why"><svg viewBox="0 0 24 24"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>{why}</p>}
                  <p className="pk-ship"><span className={`stk ${stockClass(p.stock)}`}>{p.stock}</span>{p.stock === "Pre-order" && <em>ETA 7–10 days</em>}<CompareButton id={p.id} variant="text" /></p>
                </div>
                <div className="pk-buy">
                  {p.old && <span className="tt-save">Save {tk(p.old - p.price)} <em>-{Math.round((1 - p.price / p.old) * 100)}%</em></span>}
                  <b>{tk(p.price)}</b>
                  {p.old && <s>Was {tk(p.old)}</s>}
                  <button className={`pick ${s.multi ? "multi" : "single"} ${on ? "on" : ""}`} disabled={out && !on} onClick={() => choose(slot, p)} aria-pressed={on}>
                    <i />{s.multi ? (on ? "Added" : "Add") : on ? "Chosen" : "Choose"}
                  </button>
                </div>
              </li>
            );
          })}
          {loading && <li className="empty"><b>Loading {s.label.toLowerCase()}…</b><p>Fetching the latest parts and prices.</p></li>}
          {!loading && !shown.length && <li className="empty"><b>Nothing matches</b><p>{all.length ? "Clear the quick filter or show incompatible parts." : "No products in this category yet."}</p></li>}
        </ul>
      </section>

      {/* portalled: the builder is zoomed on desktop, which would shrink a fixed drawer inside it */}
      {createPortal(
        <>
          <div className={`scrim ${filters ? "on" : ""}`} onClick={() => setFilters(false)} />
          <aside className={`drawer pk-drawer ${filters ? "on" : ""}`} role="dialog" aria-modal="true" aria-labelledby="pk-dr-h" aria-hidden={!filters} inert={!filters}>
            <div className="dr-head">
              <b id="pk-dr-h">Filter {s.label}</b>
              <button className="ib" onClick={() => setFilters(false)} aria-label="Close filters"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
            </div>
            <div className="pk-dr-body">
              <fieldset>
                <legend>Brand</legend>
                <div className="chips">
                  <button className={!brand ? "on" : ""} onClick={() => setBrand("")}>All brands</button>
                  {brands.map((b) => <button key={b} className={brand === b ? "on" : ""} onClick={() => setBrand(brand === b ? "" : b)}>{b}</button>)}
                </div>
              </fieldset>
              <fieldset>
                <legend>Availability</legend>
                <label className="agree"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /><span className="box" /><span>In stock only</span></label>
              </fieldset>
              <fieldset>
                <legend>Compatibility</legend>
                <label className="agree"><input type="checkbox" checked={compatOnly} onChange={(e) => setCompatOnly(e.target.checked)} /><span className="box" /><span>Only parts that fit my build</span></label>
              </fieldset>
            </div>
            <div className="dr-foot">
              <div className="dr-btns">
                <button className="btn btn-line" onClick={clearFilters} disabled={!active}>Clear all</button>
                <button className="btn btn-red" onClick={() => setFilters(false)}>Show {shown.length} part{shown.length === 1 ? "" : "s"}</button>
              </div>
            </div>
          </aside>
        </>,
        document.body,
      )}
    </div>
  );
}
