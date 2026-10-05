"use client";

import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import ProductArt from "../shop/ProductArt";
import { CompareIcon } from "./CompareButton";
import { MAX_COMPARE, useCompare } from "./CompareProvider";
import CompareSheet from "./CompareSheet";

/** Floating tray: what's in the compare list + a button that slides the comparison up. Also shows compare notices. */
export default function CompareDock() {
  const { products, remove, notice, ready } = useCompare();
  const path = usePathname();
  const [sheet, setSheet] = useState<"closed" | "open" | "closing">("closed");
  const close = useCallback(() => setSheet("closing"), []);
  const closed = useCallback(() => setSheet("closed"), []);

  // following a link out of the sheet (a product, the header) drops it straight away
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) { setLastPath(path); setSheet("closed"); }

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
          <button className="btn btn-red" onClick={() => setSheet("open")} aria-haspopup="dialog">
            {products.length < 2 ? "Add one more" : "Compare now"}
          </button>
        </div>
      )}
      {sheet !== "closed" && <CompareSheet closing={sheet === "closing"} onClose={close} onClosed={closed} />}
    </>
  );
}
