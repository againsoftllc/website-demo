import { CATEGORIES } from "./products";

/* top-level menu item → category page */
const TOP: Record<string, string> = {
  Laptop: "laptop", "PC Components": "processor", Desktop: "desktop", Monitor: "monitor",
  UPS: "ups", Accessories: "keyboard-mouse", "Gaming Gear": "headset",
};
/* mega-menu link text → category it belongs to */
const ITEM: Record<string, string> = {
  "Desktop RAM": "ram", "NVMe SSD": "ssd", "SATA SSD": "ssd", "External SSD": "ssd",
  ...Object.fromEntries(CATEGORIES.map((c) => [c.name, c.slug])),
};

export const topHref = (name: string) => `/category/${TOP[name] ?? "all"}`;

export function megaHref(top: string, col: string, item: string) {
  if (ITEM[item]) return `/category/${ITEM[item]}`;
  if (col === "Brand" || col === "Top Brands") return `${topHref(top === "PC Components" ? "" : top)}?brand=${encodeURIComponent(item)}`;
  return topHref(top);
}

/** Fired by the mobile bottom bar's "Category" button to open the header's mobile menu. */
export const OPEN_MENU_EVENT = "ut:open-menu";
