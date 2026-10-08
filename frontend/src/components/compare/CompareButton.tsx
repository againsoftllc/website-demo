"use client";

import { useCompare } from "./CompareProvider";
import type { ProductId } from "@/lib/products";

export const CompareIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7" /></svg>
);

/** Toggle a product in the compare list. `variant="icon"` for cards, `"text"` for rows/detail lists. */
export default function CompareButton({ id, variant = "icon" }: { id: ProductId; variant?: "icon" | "text" }) {
  const { has, toggle, ready } = useCompare();
  const on = ready && has(id);
  const label = on ? "Remove from compare" : "Add to compare";
  return (
    <button
      type="button"
      className={`cmp-btn ${variant} ${on ? "on" : ""}`}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(id); }}
    >
      <CompareIcon />
      {variant === "text" && <span>{on ? "Comparing" : "Compare"}</span>}
    </button>
  );
}
