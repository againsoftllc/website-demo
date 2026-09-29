import Link from "next/link";
import { BUILDS, tk, type IconKey } from "@/lib/data";
import { BRAND_LIST, TOP_BRANDS } from "@/lib/brands";
import { POSTS } from "@/lib/blog";
import { BUNDLES } from "@/lib/bundles";
import { CATEGORIES, countIn } from "@/lib/products";
import BrandLogo from "./brands/BrandLogo";
import { PostCard } from "./blog/BlogList";
import BundleCard from "./bundles/BundleCard";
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

export function Combos() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">Bundle &amp; save</span><h2>Combo Deals</h2><p>একসাথে কিনুন, বেশি সেভ করুন</p></div><Link href="/bundles" className="more-link">All bundles <Arrow /></Link></div>
      <div className="combos" id="combos">
        {BUNDLES.slice(0, 3).map((b) => <BundleCard key={b.slug} b={b} />)}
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
            <div className="btns"><Link href="/pc-builder" className="btn btn-red">Customize</Link><a className="icon-btn" aria-label="Add to cart"><Cart /></a></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">Authorized</span><h2>Brands We Supply</h2></div><Link href="/brands" className="more-link">All {BRAND_LIST.length} brands A–Z <Arrow /></Link></div>
      <div className="brands" id="brands">
        {TOP_BRANDS.map((b) => (
          <Link key={b.slug} href={`/brands/${b.slug}`} className="brand">
            <BrandLogo b={b} /><span><b>{b.name}</b><em>{b.count} products</em></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function LatestPosts() {
  return (
    <section className="wrap sec">
      <div className="head"><div><span className="eyebrow">From our blog</span><h2>Guides &amp; Buying Advice</h2></div><Link href="/blog" className="more-link">All articles <Arrow /></Link></div>
      <div className="post-grid home-posts">{POSTS.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
    </section>
  );
}
