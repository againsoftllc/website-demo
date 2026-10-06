import type { IconKey } from "@/lib/data";
import { highlights } from "@/lib/productInfo";
import { catBySlug, type Product } from "@/lib/products";
import { Arrow, Icon } from "../Icon";

/* a label and icon for each kind of highlight; anything else gets the category's icon */
const KINDS: [RegExp, string, IconKey][] = [
  [/warranty|licen[cs]e/i, "Warranty", "shield"],
  [/\bRAM\b.*(SSD|HDD)/, "Memory & storage", "ram"],
  [/Processor$/, "Processor", "cpu"],
  [/Graphics$|GeForce|Radeon|Video memory/i, "Graphics", "gpu"],
  [/memory type|DDR\d|CAS latency/i, "Memory", "ram"],
  [/Display$|refresh rate|resolution|panel|response time/i, "Display", "mon"],
  [/operating system|^windows|\bDOS\b/i, "Operating system", "os"],
  [/wi-?fi|bluetooth/i, "Connectivity", "wifi"],
  [/socket|form factor/i, "Platform", "mb"],
  [/output power|cabling/i, "Power", "psu"],
];

/** the product card's highlights, each as a labelled tile — "Cores / Threads: 6C/12T" splits into label and value */
export default function KeyFeatures({ p }: { p: Product }) {
  const fallback = catBySlug(p.cat)?.icon ?? "tool";
  const items = highlights(p).map((h) => {
    const kind = KINDS.find(([re]) => re.test(h));
    const at = h.indexOf(": ");
    return at > 0
      ? { label: h.slice(0, at), value: h.slice(at + 2), icon: kind?.[2] ?? fallback }
      : { label: kind?.[1] ?? "Feature", value: h, icon: kind?.[2] ?? fallback };
  });
  if (!items.length) return null;

  return (
    <section className="pd-keys" aria-labelledby="pd-keys-h">
      <div className="pd-keys-top">
        <h2 id="pd-keys-h" className="eyebrow">Key features</h2>
        <a href="#pd-specs">Full specs <Arrow /></a>
      </div>
      <ul>
        {items.map((x) => (
          <li key={x.value}>
            <span className="pd-keys-ic"><Icon k={x.icon} /></span>
            <span><small>{x.label}</small><b title={x.value}>{x.value}</b></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
