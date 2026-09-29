import type { IconKey } from "./data";
import { PRODUCTS, productById, type Product, type Stock } from "./products";

export type BundleType = "Gaming" | "Office" | "Peripherals" | "Upgrade";

export type Bundle = {
  slug: string;
  name: string;
  tagline: string;
  type: BundleType;
  items: Product[];
  /** sum of the items bought separately */
  total: number;
  /** bundle price after discount */
  price: number;
  save: number;
  pct: number;
  stock: Stock;
  /** made by the customer on /bundles/create */
  custom?: boolean;
  /** free gifts the customer chose (custom bundles) */
  gifts?: Gift[];
};

/* [slug, name, tagline, type, discount %, product-name fragments] */
const SEED: [string, string, string, BundleType, number, string[]][] = [
  ["amd-ryzen-5-gaming-combo", "AMD Ryzen 5 Gaming Combo", "The sweet spot for 1080p/1440p gaming on the AM5 platform — ready for future Ryzen upgrades.", "Gaming", 12,
    ["Ryzen 5 9600X Processor", "TUF Gaming B650-Plus WiFi", "T-Force Delta RGB DDR5 6000MHz 32GB"]],
  ["intel-core-i5-office-combo", "Intel Core i5 Office Combo", "A fast, reliable core for office and study PCs with plenty of NVMe storage.", "Office", 10,
    ["Core i5-14400F Processor", "PRO B760M-A WiFi", "Kingston NV3 NVMe M.2 SSD 1TB"]],
  ["gamers-peripheral-combo", "Gamer's Peripheral Combo", "180Hz monitor, a compact optical keyboard and a headset tuned for positional audio.", "Peripherals", 12,
    ['TUF Gaming VG249Q3A', "Razer Huntsman Mini", "HyperX Cloud III"]],
  ["ryzen-7-x3d-power-combo", "Ryzen 7 X3D Power Combo", "The fastest gaming CPU pairing: 7800X3D with X870 and low-latency DDR5.", "Gaming", 9,
    ["Ryzen 7 7800X3D", "ROG Strix X870-A", "Trident Z5 RGB DDR5 6000MHz 32GB"]],
  ["budget-apu-starter-combo", "Budget APU Starter Combo", "Play light games without a graphics card — perfect for a first PC.", "Office", 8,
    ["Ryzen 5 5600G", "B450M-A Pro Max II", "Vengeance LPX DDR4 3200MHz 16GB"]],
  ["streamer-pro-kit", "Streamer Pro Kit", "Pro-grade wireless mouse, a tactile TKL keyboard and a studio-class headset.", "Peripherals", 11,
    ["G Pro X Superlight 2", "Alloy Origins Core", "G Pro X 2 Wireless Headset"]],
  ["rtx-5070-power-duo", "RTX 5070 + Gold PSU Duo", "Drop-in graphics upgrade with a quality 750W Gold power supply to match.", "Upgrade", 7,
    ["RTX 5070 Windforce", "RM750e"]],
  ["storage-upgrade-duo", "Storage Upgrade Duo", "3TB of Gen4 NVMe: a big game drive plus a blazing boot drive.", "Upgrade", 9,
    ["990 EVO Plus NVMe M.2 SSD 2TB", "SN850X NVMe M.2 SSD 1TB"]],
  ["home-office-power-duo", "Home Office Power Duo", "A comfortable 24\" monitor with a UPS to ride through load-shedding.", "Office", 8,
    ["Dell SE2425H", "BX1100C-IN"]],
];

const find = (frag: string) => {
  const p = PRODUCTS.find((x) => x.name.includes(frag));
  if (!p) throw new Error(`Bundle product not found: ${frag}`);
  return p;
};

const stockOf = (items: Product[]): Stock =>
  items.some((p) => p.stock === "Out of stock") ? "Out of stock" : items.some((p) => p.stock === "Pre-order") ? "Pre-order" : "In stock";

export const BUNDLES: Bundle[] = SEED.map(([slug, name, tagline, type, pct, frags]) => {
  const items = frags.map(find);
  const total = items.reduce((s, p) => s + p.price, 0);
  const price = Math.round((total * (1 - pct / 100)) / 100) * 100;
  return { slug, name, tagline, type, items, total, price, save: total - price, pct, stock: stockOf(items) };
});

export const bundleBySlug = new Map(BUNDLES.map((b) => [b.slug, b]));
export const BUNDLE_TYPES: BundleType[] = ["Gaming", "Office", "Peripherals", "Upgrade"];

/* ===== customer-made bundles ===== */
export type Gift = { id: string; name: string; value: number; icon: IconKey; premium?: boolean };

/** free gifts customers choose from; premium ones only come with the biggest bundle */
export const GIFTS: Gift[] = [
  { id: "jersey", name: "Gaming Jersey", value: 1200, icon: "shirt" },
  { id: "mousepad", name: "XL Gaming Mouse Pad", value: 900, icon: "pad" },
  { id: "usbhub", name: "4-Port USB 3.0 Hub", value: 800, icon: "tool" },
  { id: "backpack", name: "Gaming Backpack", value: 2500, icon: "bag" },
  { id: "headset", name: "Wired Gaming Headset", value: 2200, icon: "head" },
  { id: "mouse", name: "RGB Gaming Mouse", value: 1800, icon: "mouse", premium: true },
  { id: "controller", name: "Wireless Gamepad", value: 3000, icon: "game", premium: true },
  { id: "keyboard", name: "Mechanical Keyboard", value: 3500, icon: "kb", premium: true },
];
export const giftById = new Map(GIFTS.map((g) => [g.id, g]));

/** one plan per bundle size: discount, how many gifts to choose and whether premium gifts are allowed */
export const CUSTOM_PLANS = [
  { size: 2, pct: 3, picks: 1, premium: false },
  { size: 3, pct: 5, picks: 2, premium: false },
  { size: 4, pct: 8, picks: 2, premium: true },
] as const;
export type CustomPlan = (typeof CUSTOM_PLANS)[number];
export const CUSTOM_MIN = CUSTOM_PLANS[0].size;
export const CUSTOM_MAX = CUSTOM_PLANS[CUSTOM_PLANS.length - 1].size;
export const planFor = (size: number) => CUSTOM_PLANS.find((p) => p.size === size);
export const giftsFor = (plan: CustomPlan) => GIFTS.filter((g) => plan.premium || !g.premium);

/** keep the chosen gifts that the plan allows, then top up with the first available ones */
export function fitGifts(chosen: string[], plan: CustomPlan): string[] {
  const pool = giftsFor(plan).map((g) => g.id);
  const kept = [...new Set(chosen)].filter((id) => pool.includes(id)).slice(0, plan.picks);
  return [...kept, ...pool.filter((id) => !kept.includes(id))].slice(0, plan.picks);
}

const CUSTOM_PREFIX = "c-";
/* cart key: c-<id.id.id>~<gift.gift> */
export const customCode = (ids: number[], gifts: string[]) => `${CUSTOM_PREFIX}${ids.join(".")}~${gifts.join(".")}`;
export const customHref = (ids: number[], gifts: string[]) => `/bundles/create?size=${ids.length}&items=${ids.join(",")}&gifts=${gifts.join(",")}`;

/** "12,45,88" → valid, unique, available product ids (max 4) */
export function parseCustomIds(raw: string | null | undefined): number[] {
  const ids = (raw ?? "").split(/[.,]/).map(Number).filter((id) => productById.has(id));
  return [...new Set(ids)].filter((id) => productById.get(id)!.stock !== "Out of stock").slice(0, CUSTOM_MAX);
}
export const parseGiftIds = (raw: string | null | undefined) => (raw ?? "").split(/[.,]/).filter((id) => giftById.has(id));

export function customBundle(ids: number[], giftIds: string[]): Bundle | null {
  const plan = planFor(ids.length);
  if (!plan) return null;
  const gifts = fitGifts(giftIds, plan);
  const items = ids.map((id) => productById.get(id)!);
  const total = items.reduce((s, p) => s + p.price, 0);
  const price = Math.round((total * (1 - plan.pct / 100)) / 100) * 100;
  return {
    slug: customCode(ids, gifts), name: `My Custom Bundle · ${items.length} items`, tagline: "Built by you", type: "Upgrade",
    items, total, price, save: total - price, pct: plan.pct, stock: stockOf(items), custom: true, gifts: gifts.map((id) => giftById.get(id)!),
  };
}

/** curated bundle by slug, or a custom one from its "c-<ids>~<gifts>" code */
export function findBundle(slug: string): Bundle | undefined {
  if (!slug.startsWith(CUSTOM_PREFIX)) return bundleBySlug.get(slug);
  const [items, gifts] = slug.slice(CUSTOM_PREFIX.length).split("~");
  return customBundle(parseCustomIds(items), parseGiftIds(gifts)) ?? undefined;
}
