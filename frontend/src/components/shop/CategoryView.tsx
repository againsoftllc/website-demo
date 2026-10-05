"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ic, tk } from "@/lib/data";
import { categoryIntro } from "@/lib/productInfo";
import { PRODUCTS, catBySlug, type Condition, type Product, type Stock } from "@/lib/products";
import type { Brand } from "@/lib/brands";
import BrandLogo from "../brands/BrandLogo";
import CategoryBanner from "./CategoryBanner";
import Pagination from "./Pagination";
import PriceRange from "./PriceRange";
import ProductCard from "./ProductCard";

const CONDITIONS: Condition[] = ["New", "Open Box", "Refurbished"];
const STOCKS: Stock[] = ["In stock", "Pre-order", "Out of stock"];
const SORTS = [
  ["newest", "Newest"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
  ["discount", "Biggest Discount"],
  ["name", "Name: A–Z"],
] as const;
type Sort = (typeof SORTS)[number][0];
const PER_PAGE = [12, 24, 48];
// brands listed before "Show all" — keeps the filter panel within one screen
const BRANDS_SHOWN = 6;

export type Query = Partial<Record<"q" | "brand" | "cat" | "cond" | "stock" | "min" | "max" | "sort" | "per" | "page", string>>;

const list = (v?: string) => (v ? v.split(",").filter(Boolean) : []);
const num = (v?: string) => (v && !isNaN(+v) ? v : "");

function sortBy(a: Product[], s: Sort) {
  const r = [...a];
  if (s === "price-asc") r.sort((x, y) => x.price - y.price);
  else if (s === "price-desc") r.sort((x, y) => y.price - x.price);
  else if (s === "name") r.sort((x, y) => x.name.localeCompare(y.name));
  else if (s === "discount") r.sort((x, y) => (y.old ? 1 - y.price / y.old : 0) - (x.old ? 1 - x.price / x.old : 0));
  else r.sort((x, y) => y.id - x.id);
  return r;
}

/** price slider bounds for a product set, rounded out to a step that suits its spread */
function priceBounds(items: Product[]) {
  if (!items.length) return null;
  const ps = items.map((p) => p.price);
  const lo0 = Math.min(...ps), hi0 = Math.max(...ps);
  const step = [50, 100, 500, 1000, 5000].find((s) => s >= (hi0 - lo0) / 400) ?? 10000;
  const lo = Math.floor(lo0 / step) * step;
  return { lo, hi: Math.max(lo + step, Math.ceil(hi0 / step) * step), step };
}

function countBy<T extends string>(items: Product[], key: (p: Product) => T) {
  const m = new Map<T, number>();
  items.forEach((p) => m.set(key(p), (m.get(key(p)) ?? 0) + 1));
  return m;
}

function Check({ label, count, on, toggle }: { label: string; count: number; on: boolean; toggle: () => void }) {
  return (
    <label className={`chk ${count ? "" : "zero"}`}>
      <input type="checkbox" checked={on} onChange={toggle} />
      <span className="box" /><span className="lbl">{label}</span><span className="n">{count.toLocaleString("en-US")}</span>
    </label>
  );
}

/** slug: category page. brand: brand page — products locked to that brand, categories become a filter. */
export default function CategoryView({ slug, query, brand }: { slug: string; query: Query; brand?: Brand }) {
  const [catSel, setCatSel] = useState(brand && brand.cats.includes(query.cat ?? "") ? query.cat! : "");
  const cat = catBySlug(brand ? catSel : slug);
  const q = (query.q ?? "").trim();

  const [cond, setCond] = useState<string[]>(list(query.cond));
  const [stock, setStock] = useState<string[]>(list(query.stock));
  const [brands, setBrands] = useState<string[]>(list(query.brand));
  const [min, setMin] = useState(num(query.min));
  const [max, setMax] = useState(num(query.max));
  const [sort, setSort] = useState<Sort>(SORTS.some((s) => s[0] === query.sort) ? (query.sort as Sort) : "newest");
  const [per, setPer] = useState(PER_PAGE.includes(+(query.per ?? 0)) ? +query.per! : 12);
  const [page, setPage] = useState(Math.max(1, +(query.page ?? 1) || 1));
  const [allBrands, setAllBrands] = useState(false);
  const [panel, setPanel] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLElement>(null);

  // Sticky filters without an inner scrollbar: a panel that fits sticks under the header; a taller one
  // scrolls with the page and sticks once its bottom is in view (negative `top`), so every filter stays reachable.
  useEffect(() => {
    const el = side.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--side-top", `${Math.min(140, window.innerHeight - el.offsetHeight - 16)}px`);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, []);

  // products in this category / search, before sidebar filters (drives the counts)
  const base = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => (cat ? p.cat === cat.slug : true) && (!brand || p.brand === brand.name))
      .filter((p) => words.every((w) => `${p.name} ${p.brand} ${p.spec}`.toLowerCase().includes(w)));
  }, [cat, q, brand]);

  const counts = useMemo(() => ({
    cond: countBy(base, (p) => p.condition),
    stock: countBy(base, (p) => p.stock),
    brand: countBy(base, (p) => p.brand),
  }), [base]);
  const brandList = [...counts.brand.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const bounds = useMemo(() => priceBounds(base), [base]);

  // the slider updates min/max on every move; let the grid catch up without blocking the drag
  const dMin = useDeferredValue(min), dMax = useDeferredValue(max);
  const filtered = useMemo(() => sortBy(base.filter((p) =>
    (!cond.length || cond.includes(p.condition)) &&
    (!stock.length || stock.includes(p.stock)) &&
    (!brands.length || brands.includes(p.brand)) &&
    (!dMin || p.price >= +dMin) &&
    (!dMax || p.price <= +dMax)
  ), sort), [base, cond, stock, brands, dMin, dMax, sort]);

  const pagesTotal = Math.max(1, Math.ceil(filtered.length / per));
  const cur = Math.min(page, pagesTotal);
  const shown = filtered.slice((cur - 1) * per, cur * per);

  // keep the URL shareable: /category/x?brand=ASUS&sort=price-asc&page=2
  // debounced so dragging the price slider doesn't hit the browser's replaceState rate limit
  useEffect(() => {
    const t = setTimeout(() => {
      const sp = new URLSearchParams();
      if (q) sp.set("q", q);
      if (brand && catSel) sp.set("cat", catSel);
      if (brands.length) sp.set("brand", brands.join(","));
      if (cond.length) sp.set("cond", cond.join(","));
      if (stock.length) sp.set("stock", stock.join(","));
      if (min) sp.set("min", min);
      if (max) sp.set("max", max);
      if (sort !== "newest") sp.set("sort", sort);
      if (per !== 12) sp.set("per", String(per));
      if (cur > 1) sp.set("page", String(cur));
      const s = sp.toString();
      window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
    }, 250);
    return () => clearTimeout(t);
  }, [q, brand, catSel, brands, cond, stock, min, max, sort, per, cur]);

  const reset = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setPage(1); };
  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    reset(set)(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const clearAll = () => { setCond([]); setStock([]); setBrands([]); setMin(""); setMax(""); setPage(1); };
  const goPage = (p: number) => { setPage(p); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  // a thumb resting on the end of the slider means "no limit" on that side
  const setPrice = ([a, b]: [number, number]) => {
    setMin(bounds && a > bounds.lo ? String(a) : "");
    setMax(bounds && b < bounds.hi ? String(b) : "");
    setPage(1);
  };
  const priceVal = bounds && ([min ? +min : bounds.lo, max ? +max : bounds.hi]
    .map((v) => Math.min(bounds.hi, Math.max(bounds.lo, v))).sort((x, y) => x - y) as [number, number]);

  const chips: [string, () => void][] = [
    ...brands.map((b) => [b, () => toggle(brands, setBrands, b)] as [string, () => void]),
    ...cond.map((c) => [c, () => toggle(cond, setCond, c)] as [string, () => void]),
    ...stock.map((s) => [s, () => toggle(stock, setStock, s)] as [string, () => void]),
    ...(min || max ? [[min && max ? `${tk(+min)} – ${tk(+max)}` : min ? `From ${tk(+min)}` : `Up to ${tk(+max)}`, () => { setMin(""); setMax(""); setPage(1); }] as [string, () => void]] : []),
  ];

  const title = brand ? `${brand.name}${cat ? " " + cat.name : ""}` : q ? (cat ? `${cat.name}: “${q}”` : `Results for “${q}”`) : cat ? cat.name : "All Products";
  const accent = brand ? (brand.bg === "#0b0b0b" || brand.bg === "#111" ? brand.fg : brand.bg) : cat?.color ?? "#E3121B";
  const brandCount = (c: string) => PRODUCTS.filter((p) => p.brand === brand?.name && p.cat === c).length;
  const from = filtered.length ? (cur - 1) * per + 1 : 0;

  return (
    <div className="wrap shop-page">
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        {brand ? (
          <><Link href="/brands">Brands</Link><span>/</span><b>{brand.name}</b></>
        ) : (
          <>
            {cat || q ? <Link href="/category/all">All Products</Link> : <b>All Products</b>}
            {(cat || q) && <><span>/</span><b>{q ? "Search" : cat!.name}</b></>}
          </>
        )}
      </nav>
      <div className="shop-head">
        <div className={brand ? "brand-title" : ""}>{brand && <BrandLogo b={brand} size="lg" />}<div><span className="eyebrow">{brand ? "Official brand store" : q ? "Search" : "Category"}</span><h1>{title}</h1>{!brand && !q && <p className="shop-lead">{categoryIntro(cat?.slug)}</p>}</div></div>
        <span className="total">{base.length.toLocaleString("en-US")} <em>products</em></span>
      </div>

      <div className="shop">
        <aside ref={side} className={`side ${panel ? "open" : ""}`}>
          {brand && (
            <div className="side-card">
              <h6 className="side-h">Categories</h6>
              <ul className="cat-list">
                <li><button className={!catSel ? "on" : ""} onClick={() => { setCatSel(""); setPage(1); }}>All {brand.name}<span>{brand.count}</span></button></li>
                {brand.cats.map((c) => (
                  <li key={c}><button className={catSel === c ? "on" : ""} onClick={() => { setCatSel(c); setPage(1); }}>{catBySlug(c)!.name}<span>{brandCount(c)}</span></button></li>
                ))}
                <li className="all-brands"><Link href="/brands">← All brands</Link></li>
              </ul>
            </div>
          )}

          <div className="side-card">
            <div className="side-top"><h6 className="side-h">Filters</h6><button className="clear" onClick={clearAll} disabled={!chips.length}>Clear all</button></div>

            {bounds && priceVal && <fieldset className="grp"><legend>Price range</legend>
              <PriceRange lo={bounds.lo} hi={bounds.hi} step={bounds.step} value={priceVal} onChange={setPrice} />
            </fieldset>}

            <fieldset className="grp"><legend>Condition</legend>
              {CONDITIONS.map((c) => <Check key={c} label={c} count={counts.cond.get(c) ?? 0} on={cond.includes(c)} toggle={() => toggle(cond, setCond, c)} />)}
            </fieldset>

            <fieldset className="grp"><legend>Availability</legend>
              {STOCKS.map((s) => <Check key={s} label={s} count={counts.stock.get(s) ?? 0} on={stock.includes(s)} toggle={() => toggle(stock, setStock, s)} />)}
            </fieldset>

            {!brand && <fieldset className="grp"><legend>Brand</legend>
              {(allBrands ? brandList : brandList.slice(0, BRANDS_SHOWN)).map(([b, n]) => (
                <Check key={b} label={b} count={n} on={brands.includes(b)} toggle={() => toggle(brands, setBrands, b)} />
              ))}
              {brandList.length > BRANDS_SHOWN && <button className="show-more" onClick={() => setAllBrands((v) => !v)}>{allBrands ? "Show less" : `Show all ${brandList.length} brands`}</button>}
            </fieldset>}
          </div>
          <button className="btn btn-red side-done" onClick={() => setPanel(false)}>Show {filtered.length} products</button>
        </aside>

        <section className="shop-main" ref={top}>
          {brand ? (
            <div className="shop-banner" style={{ background: `linear-gradient(100deg,#0e0e11 40%,${accent}55)` }}>
              <div>
                <span className="eyebrow" style={{ color: accent }}>Authorized {brand.name} seller</span>
                <h2>Genuine {brand.name}{cat ? " " + cat.name.toLowerCase() : ""}, official warranty.</h2>
                <p>Official warranty · 0% EMI on 29 banks · Fast delivery</p>
              </div>
              {cat ? <svg viewBox="0 0 24 24" style={{ color: accent }} dangerouslySetInnerHTML={{ __html: ic[cat.icon] }} /> : <BrandLogo b={brand} size="xl" />}
            </div>
          ) : (
            <CategoryBanner cat={cat?.slug} eager />
          )}

          <div className="toolbar">
            <button className="btn btn-line filt-btn" onClick={() => setPanel(true)}>
              <svg viewBox="0 0 24 24"><path d="M3 5h18M6 12h12M10 19h4" /></svg>Filters{chips.length ? ` (${chips.length})` : ""}
            </button>
            <span className="showing">Showing <b>{from}–{from ? from + shown.length - 1 : 0}</b> of <b>{filtered.length.toLocaleString("en-US")}</b></span>
            <div className="tb-right">
              <label>Show<select value={per} onChange={(e) => { setPer(+e.target.value); setPage(1); }}>{PER_PAGE.map((n) => <option key={n}>{n}</option>)}</select></label>
              <label>Sort<select value={sort} onChange={(e) => { setSort(e.target.value as Sort); setPage(1); }}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="chips">
              {chips.map(([l, rm]) => <button key={l} onClick={rm}>{l}<span aria-hidden>✕</span></button>)}
              <button className="clear" onClick={clearAll}>Clear all</button>
            </div>
          )}

          {shown.length ? (
            <div className="grid">{shown.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          ) : (
            <div className="empty">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <b>No products match these filters</b>
              <p>Try removing a filter or widening the price range.</p>
              {chips.length > 0 && <button className="btn btn-red" onClick={clearAll}>Clear all filters</button>}
            </div>
          )}

          <Pagination page={cur} total={pagesTotal} onChange={goPage} />
        </section>
      </div>
      {panel && <div className="scrim on" onClick={() => setPanel(false)} />}
    </div>
  );
}
