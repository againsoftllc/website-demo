import { specRows } from "./compare";
import { PRODUCTS, catBySlug, type Product } from "./products";

/* what people usually buy alongside each category */
export const GOES_WITH: Record<string, string[]> = {
  processor: ["cpu-cooler", "motherboard", "ram", "pc-accessory"],
  motherboard: ["processor", "ram", "ssd", "wifi-adapter"],
  ram: ["motherboard", "ssd", "processor"],
  "graphics-card": ["power-supply", "monitor", "casing", "processor"],
  "power-supply": ["graphics-card", "casing", "ups"],
  casing: ["case-fan", "power-supply", "cpu-cooler"],
  ssd: ["hdd", "pc-accessory", "ram"],
  hdd: ["ssd", "ups"],
  monitor: ["keyboard-mouse", "headset", "mouse-pad"],
  laptop: ["headset", "keyboard-mouse", "mouse-pad", "ssd"],
  desktop: ["monitor", "ups", "keyboard-mouse", "software"],
  "keyboard-mouse": ["mouse-pad", "headset", "monitor"],
  headset: ["microphone", "keyboard-mouse", "controller"],
  "cpu-cooler": ["processor", "pc-accessory", "case-fan"],
  "case-fan": ["casing", "cpu-cooler"],
  ups: ["desktop", "monitor"],
};

const rnd = (n: number) => { const x = Math.sin(n * 7919 + 104729) * 10000; return x - Math.floor(x); };

export function rating(p: Product) {
  const count = Math.floor(rnd(p.id) * 42);
  return { count, avg: count ? Math.round((3.8 + rnd(p.id + 1) * 1.2) * 10) / 10 : 0 };
}

const NAMES = ["Rakib H.", "Nusrat J.", "Tanvir A.", "Sajid K.", "Mim R.", "Fahim R.", "Anika T.", "Arif M.", "Sabbir H.", "Tasnim F."];
const GOOD = ["Genuine product with official warranty. Delivery inside Dhaka was next day.", "Works exactly as described. Packaging was excellent and the invoice was included.", "Great value at this price. The showroom staff helped me pick the right one.", "Installed it the same day — no issues at all. Would buy from Ultra again."];
const OK = ["Good product, but delivery took a day longer than expected.", "Does the job. Price was a bit higher than I hoped but it's genuine.", "Solid build quality. Setup instructions could be clearer."];

export type Review = { name: string; stars: number; text: string; date: string; verified: boolean };
export function reviews(p: Product): Review[] {
  const { count, avg } = rating(p);
  return Array.from({ length: Math.min(count, 4) }, (_, i) => {
    const r = rnd(p.id * 13 + i);
    const stars = Math.max(3, Math.min(5, Math.round(avg + (r - 0.5) * 1.4)));
    const pool = stars >= 4 ? GOOD : OK;
    const d = new Date(Date.UTC(2026, 8 - Math.floor(r * 8), 1 + Math.floor(rnd(p.id + i) * 27)));
    return { name: NAMES[Math.floor(rnd(p.id + i * 3) * NAMES.length)], stars, text: pool[Math.floor(r * pool.length)], date: d.toISOString().slice(0, 10), verified: r > 0.25 };
  });
}

/** Short model code, e.g. "UT-00088" (demo SKU). */
export const sku = (p: Product) => `UT-${String(p.id).padStart(5, "0")}`;

export const warranty = (p: Product) =>
  p.condition !== "New" ? "6 months store warranty" :
  ["processor", "motherboard", "graphics-card", "ssd", "hdd", "ram"].includes(p.cat) ? "3 years official brand warranty" :
  ["software"].includes(p.cat) ? "Lifetime license (non-refundable once activated)" : "1 year official brand warranty";

const FEATURES: Record<string, string[]> = {
  processor: ["Unlocked multi-core performance for gaming and creation", "Supports the latest DDR memory and PCIe standards", "Advanced power management for cooler, quieter operation"],
  "graphics-card": ["Real-time ray tracing and AI upscaling", "Multi-fan cooling with 0dB idle mode", "DisplayPort and HDMI 2.1 outputs for high-refresh displays"],
  motherboard: ["Robust VRM for stable boost clocks", "M.2 slots with heatsinks for fast NVMe storage", "BIOS flashback and easy overclocking"],
  ram: ["XMP / EXPO one-click overclock profiles", "Aluminium heat spreader", "Tested for compatibility with major motherboards"],
  ssd: ["NVMe speeds for fast boot and game loads", "Low power draw, runs cool", "Includes migration software"],
  monitor: ["Adaptive sync for tear-free gaming", "Flicker-free, low blue light modes", "Slim bezels for multi-monitor setups"],
  laptop: ["Thin and light chassis with backlit keyboard", "Fast charging battery", "Wi-Fi 6 and USB-C connectivity"],
  "power-supply": ["80 PLUS certified efficiency", "Japanese capacitors for longevity", "Silent fan mode at low loads"],
};
export function features(p: Product) {
  return [...(FEATURES[p.cat] ?? ["Built for everyday reliability", "Backed by official warranty in Bangladesh", "Supported by our in-house RMA & service center"]), ...p.spec.split(" · ").map((s) => `${s}`)];
}

export function overview(p: Product) {
  const cat = catBySlug(p.cat)?.name.toLowerCase() ?? "product";
  return `The ${p.name} is a ${p.condition === "New" ? "brand-new" : p.condition.toLowerCase()} ${cat} from ${p.brand}. ${specRows(p).map(([k, v]) => `${k}: ${v}`).join(", ")}. Every unit sold by Ultra Technology is 100% genuine, comes with ${warranty(p).toLowerCase()}, and is supported by our RMA & service center at Multiplan Center.`;
}

/** Other variants in the same group (capacity / configuration). */
export const variantsOf = (p: Product) => PRODUCTS.filter((x) => x.group === p.group);
/** Same brand, same category — "switch model". */
export const siblingsOf = (p: Product) => PRODUCTS.filter((x) => x.cat === p.cat && x.brand === p.brand && x.group !== p.group).slice(0, 6);

export function alsoBought(p: Product, n = 10) {
  const cats = GOES_WITH[p.cat] ?? ["keyboard-mouse", "headset", "ssd"];
  return cats.flatMap((c) => PRODUCTS.filter((x) => x.cat === c && x.stock !== "Out of stock").sort((a, b) => rating(b).count - rating(a).count).slice(0, 3)).slice(0, n);
}
export function bestsellers(p: Product, n = 10) {
  return PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).sort((a, b) => rating(b).count - rating(a).count).slice(0, n);
}
