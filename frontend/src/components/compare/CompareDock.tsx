"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ProductArt from "../shop/ProductArt";
import { CompareIcon } from "./CompareButton";
import { MAX_COMPARE, useCompare } from "./CompareProvider";

/** Floating tray: what's in the compare list + a shortcut to the page. Also shows compare notices. */
export default function CompareDock() {
  const { products, remove, notice, ready } = useCompare();
  const path = usePathname();
  if (!ready) return null;
  const show = products.length > 0 && path !== "/compare";

  return (
    <>
      {notice && <div className="cmp-toast" role="status">{notice}</div>}
      {show && (
        <div className="cmp-dock" aria-label="Compare list">
          <span className="cmp-dock-t"><CompareIcon />Compare <b>{products.length}/{MAX_COMPARE}</b></span>
          <div className="cmp-dock-items">
            {products.map((p) => (
              <span key={p.id} className="thumb" title={p.name}>
                <ProductArt p={p} />
                <button onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from compare`}>✕</button>
              </span>
            ))}
          </div>
          <Link href="/compare" className="btn btn-red">{products.length < 2 ? "Add one more" : "Compare now"}</Link>
        </div>
      )}
    </>
  );
}
