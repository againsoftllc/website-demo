import Link from "next/link";
import { tk } from "@/lib/data";
import type { Bundle } from "@/lib/bundles";
import { Fragment } from "react";
import ProductArt from "../shop/ProductArt";
import AddBundle from "./AddBundle";

export default function BundleCard({ b }: { b: Bundle }) {
  return (
    <article className="combo">
      <div className="tag">
        <span className="eyebrow">Bundle · {b.items.length} items</span>
        <span className="pill">Save {tk(b.save)}</span>
      </div>
      <h3><Link href={`/bundles/${b.slug}`}>{b.name}</Link></h3>
      <Link href={`/bundles/${b.slug}`} className="stack" aria-label={`View ${b.name}`}>
        {b.items.map((p, i) => (
          <Fragment key={p.id}>
            {i > 0 && <span className="plus">+</span>}
            <span className="th"><ProductArt p={p} /></span>
          </Fragment>
        ))}
        <span className="pct">-{b.pct}%</span>
      </Link>
      <ul>
        {b.items.map((p) => <li key={p.id}><span>{p.name}</span><em>{tk(p.price)}</em></li>)}
      </ul>
      <div className="foot">
        <div className="price"><b>{tk(b.price)}</b><s>{tk(b.total)}</s></div>
        <div className="foot-btns">
          <AddBundle slug={b.slug} icon disabled={b.stock === "Out of stock"} />
          <Link href={`/bundles/${b.slug}`} className="btn btn-red">View Bundle</Link>
        </div>
      </div>
    </article>
  );
}
