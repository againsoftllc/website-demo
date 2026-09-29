import Link from "next/link";
import { BRANDS, BUILDS, COMBOS, tk, type IconKey } from "@/lib/data";
import { CATEGORIES, countIn } from "@/lib/products";
import { Arrow, Cart, Icon } from "./Icon";
import RailNav from "./RailNav";

export function Categories() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">Browse</span><h2>Shop by Category</h2></div><Link href="/category/all" className="more-link">All categories <Arrow /></Link></div>
      <div className="cats" id="cats">
        {CATEGORIES.slice(0, 12).map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} className="cat"><div className="ic"><Icon k={c.icon} /></div><b>{c.name}</b><span>{countIn(c.slug)} products</span></Link>
        ))}
      </div>
    </section>
  );
}

const Th = ({ k, c }: { k: IconKey; c: string }) => (
  <div className="th"><Icon k={k} style={{ color: c }} /></div>
);

export function Combos() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">Bundle &amp; save</span><h2>Combo Deals</h2><p>একসাথে কিনুন, বেশি সেভ করুন</p></div><a className="more-link">All bundles <Arrow /></a></div>
      <div className="combos" id="combos">
        {COMBOS.map((c) => (
          <a key={c[0]} className="combo">
            <div className="tag"><span className="eyebrow">Bundle · 3 items</span><span className="pill">Save {tk(c[4] - c[3])}</span></div>
            <h3>{c[0]}</h3>
            <div className="stack">
              <Th k={c[1][0][0]} c={c[1][0][1]} /><span className="plus">+</span>
              <Th k={c[1][1][0]} c={c[1][1][1]} /><span className="plus">+</span>
              <Th k={c[1][2][0]} c={c[1][2][1]} />
            </div>
            <ul>{c[2].map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="foot"><div className="price"><b>{tk(c[3])}</b><s>{tk(c[4])}</s></div><span className="btn btn-red">View Bundle</span></div>
          </a>
        ))}
      </div>
    </section>
  );
}

const Tower = ({ a, b, i }: { a: string; b: string; i: number }) => (
  <svg viewBox="0 0 120 170">
    <defs><linearGradient id={`t${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} stopOpacity=".8" /><stop offset="1" stopColor={b} stopOpacity=".8" /></linearGradient></defs>
    <rect x="10" y="5" width="100" height="160" rx="8" fill="#0e0e11" stroke="#3f3f46" strokeWidth="2" />
    <rect x="36" y="18" width="64" height="134" rx="4" fill={`url(#t${i})`} />
    <g fill="#52525b">{[...Array(10)].map((_, k) => <rect key={k} x="18" y={20 + k * 13} width="10" height="5" rx="1" />)}</g>
    {[50, 85, 120].map((y) => <circle key={y} cx="68" cy={y} r="14" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />)}
  </svg>
);

const SPEC_ICONS: IconKey[] = ["cpu", "gpu", "ram", "ssd"];

export function Builds() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">Ready to customize</span><h2>Explore The Best Prebuilt &amp; Custom Gaming PC</h2></div><RailNav id="builds" /></div>
      <div className="rail builds" id="builds">
        {BUILDS.map((p, i) => (
          <article key={p[0]} className="pc">
            <div className="img">{p[6] && <span className="badge">{p[6]}</span>}<Tower a={p[4]} b={p[5]} i={i} /></div>
            <h3>{p[0]}</h3>
            <ul className="spec">{p[1].map((x, j) => <li key={x}><Icon k={SPEC_ICONS[j]} />{x}</li>)}</ul>
            <div className="row"><div className="price"><b>{tk(p[2])}</b><s>{tk(p[3])}</s></div><span className="save">Save {tk(p[3] - p[2])}</span></div>
            <div className="emi">0% EMI from <b>{tk(Math.round(p[2] / 12))}/mo</b></div>
            <div className="btns"><a className="btn btn-red">Customize</a><a className="icon-btn" aria-label="Add to cart"><Cart /></a></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">Authorized</span><h2>Brands We Supply</h2></div><a className="more-link">All brands A–Z <Arrow /></a></div>
      <div className="brands" id="brands">{BRANDS.map((b) => <a key={b} className="brand">{b}</a>)}</div>
    </section>
  );
}
