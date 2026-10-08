"use client";

import { useMemo } from "react";
import { GOES_WITH } from "@/lib/productInfo";
import { PRODUCTS, type ProductId } from "@/lib/products";
import RailNav from "../RailNav";
import ProductCard from "../shop/ProductCard";

export default function Together({ cats, exclude }: { cats: string[]; exclude: ProductId[] }) {
  const picks = useMemo(() => {
    const want = [...new Set(cats.flatMap((c) => GOES_WITH[c] ?? ["keyboard-mouse", "headset", "ssd"]))].filter((c) => !cats.includes(c));
    // two good-value in-stock picks per complementary category, discounted first
    return want.flatMap((c) =>
      PRODUCTS.filter((p) => p.cat === c && p.stock === "In stock" && !exclude.includes(p.id))
        .sort((a, b) => +!!b.old - +!!a.old || a.price - b.price)
        .slice(0, 2)
    ).slice(0, 10);
  }, [cats, exclude]);

  if (!picks.length) return null;
  return (
    <section className="co-together">
      <div className="wrap">
        <div className="head"><div><span className="eyebrow">Complete your setup</span><h2>Purchased Together</h2></div><RailNav id="together" /></div>
        <div className="rail together" id="together">{picks.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  );
}
