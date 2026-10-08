"use client";

import { useId, useMemo, useRef, useState } from "react";
import { tk } from "@/lib/data";
import { PRODUCTS, catBySlug, type Product, type ProductId } from "@/lib/products";
import ProductArt from "../shop/ProductArt";

/** "Search and Select Product" combobox. */
export default function ProductSearch({ onPick, exclude = [], placeholder = "Search and select product", autoFocus }: {
  onPick: (p: Product) => void; exclude?: ProductId[]; placeholder?: string; autoFocus?: boolean;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const listId = useId();
  const box = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return PRODUCTS.filter((p) => !exclude.includes(p.id) && words.every((w) => `${p.name} ${p.brand} ${catBySlug(p.cat)?.name}`.toLowerCase().includes(w))).slice(0, 8);
  }, [q, exclude]);

  const pick = (p: Product) => { onPick(p); setQ(""); setOpen(false); };

  return (
    <div className="psearch" ref={box} onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <input
        value={q}
        placeholder={placeholder}
        autoFocus={autoFocus}
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        onChange={(e) => { setQ(e.target.value); setOpen(true); setHi(0); }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(h + 1, results.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
          else if (e.key === "Enter" && results[hi]) { e.preventDefault(); pick(results[hi]); }
          else if (e.key === "Escape") setOpen(false);
        }}
      />
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      {open && q.trim() && (
        <ul id={listId} role="listbox" className="psearch-list">
          {results.length ? results.map((p, i) => (
            <li key={p.id} role="option" aria-selected={i === hi}>
              <button type="button" className={i === hi ? "hi" : ""} onMouseEnter={() => setHi(i)} onClick={() => pick(p)}>
                <span className="thumb"><ProductArt p={p} /></span>
                <span className="ps-t"><b>{p.name}</b><em>{catBySlug(p.cat)?.name} · {tk(p.price)}</em></span>
              </button>
            </li>
          )) : <li className="ps-none">No products match “{q}”</li>}
        </ul>
      )}
    </div>
  );
}
