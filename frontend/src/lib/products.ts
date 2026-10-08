import type { IconKey } from "./data";

export type Condition = "New" | "Open Box" | "Refurbished";
export type Stock = "In stock" | "Pre-order" | "Out of stock";

export type Category = {
  slug: string; name: string; icon: IconKey; color: string;
  /** short intro under the category title (lib/productInfo writes one when missing) */
  description?: string;
};

/** demo catalogue ids are numbers; products from the AgainERP API keep their string id ("oc-prod-123") */
export type ProductId = number | string;

/** one titled block of the specification table (real catalogue) */
export type SpecGroup = { name: string; rows: [string, string][] };

/** a purchasable variant of a real product — e.g. { Color: "Black", "Switch Color": "Red" } */
export type ProductVariant = {
  id: string;
  name: string;
  sku: string;
  price: number;
  inStock: boolean;
  image?: string;
  isDefault: boolean;
  options: Record<string, string>;
};

export type Product = {
  id: ProductId;
  slug: string;
  name: string;
  cat: string;
  brand: string;
  spec: string;
  price: number;
  old?: number;
  condition: Condition;
  stock: Stock;
  /** products that differ only by variant (capacity / configuration / colour) share a group */
  group: string;
  /** variant label within the group, e.g. "1TB" or "16GB RAM 512GB SSD · Silver" ("" when there's one) */
  variant: string;
  /** what sets this variant apart within its group, one entry per option — e.g. { "RAM / Storage": "16GB / 512GB", Color: "Silver" } */
  options?: Record<string, string>;
  /** product photo (transparent PNG in /public/products, shared per category) */
  image?: string;
  /* Optional catalogue extras; when missing, lib/productInfo derives demo values from the spec. */
  /** key points shown as bullets on product cards, e.g. the parts of a PC build */
  highlights?: string[];
  /** one-sentence description for cards and the product page */
  summary?: string;
  /** running promotion; `endsAt` is an ISO date-time */
  offer?: { label: string; endsAt: string };
  /** units on hand */
  qty?: number;

  /* Real catalogue (AgainERP API). Present → the page shows these instead of the demo values in lib/productInfo. */
  /** true for products that came from the API */
  real?: boolean;
  /** category name when `cat` is not one of CATEGORIES (the API has 1,200+ categories) */
  catName?: string;
  /** breadcrumb trail of the primary category, root first: [name, slug] */
  catPath?: [string, string][];
  sku?: string;
  /** filterable spec values by attribute code, e.g. { socket: "AMD AM5", memory_type: "DDR5" } */
  attrs?: Record<string, string>;
  images?: string[];
  specGroups?: SpecGroup[];
  /** full description (HTML from the store's admin) */
  overviewHtml?: string;
  /** the page's own SEO title / meta description from the admin (the previous shop's, after the import) */
  seoTitle?: string;
  seoDescription?: string;
  variants?: ProductVariant[];
  rating?: { avg: number; count: number };
  reviewList?: { name: string; stars: number; text: string; date: string; verified: boolean }[];
  questionList?: { q: string; a: string }[];
  related?: Product[];
};

/** demo maths (ratings, stock counts, picks) needs a number; real ids hash to a stable one */
export const numId = (p: { id: ProductId }) => {
  if (typeof p.id === "number") return p.id;
  let h = 0;
  for (const ch of p.id) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
};

/** a product price of 0 means "call for price" on the real catalogue */
export const callForPrice = (p: Product) => !!p.real && p.price <= 0;

export const CATEGORIES: Category[] = [
  { slug: "laptop", name: "Laptop", icon: "lap", color: "#38BDF8" },
  { slug: "desktop", name: "Desktop PC", icon: "desk", color: "#A855F7" },
  { slug: "processor", name: "Processor", icon: "cpu", color: "#E3121B" },
  { slug: "graphics-card", name: "Graphics Card", icon: "gpu", color: "#22C55E" },
  { slug: "motherboard", name: "Motherboard", icon: "mb", color: "#0EA5E9" },
  { slug: "ram", name: "RAM", icon: "ram", color: "#7C3AED" },
  { slug: "ssd", name: "SSD", icon: "ssd", color: "#F97316" },
  { slug: "monitor", name: "Monitor", icon: "mon", color: "#1D4ED8" },
  { slug: "power-supply", name: "Power Supply", icon: "psu", color: "#FFB020" },
  { slug: "casing", name: "Casing", icon: "case", color: "#94A3B8" },
  { slug: "ups", name: "UPS", icon: "ups", color: "#EAB308" },
  { slug: "keyboard-mouse", name: "Keyboard & Mouse", icon: "kb", color: "#16A34A" },
  { slug: "headset", name: "Headset", icon: "head", color: "#EC4899" },
  { slug: "cpu-cooler", name: "CPU Cooler", icon: "cooler", color: "#2DD4BF" },
  { slug: "hdd", name: "Hard Disk", icon: "hdd", color: "#64748B" },
  { slug: "software", name: "Software", icon: "os", color: "#0EA5E9" },
  { slug: "case-fan", name: "Case Fan", icon: "fan", color: "#A855F7" },
  { slug: "wifi-adapter", name: "WiFi Adapter", icon: "wifi", color: "#22C55E" },
  { slug: "pc-accessory", name: "PC Accessories", icon: "tool", color: "#F97316" },
  { slug: "mouse-pad", name: "Mouse Pad", icon: "pad", color: "#E3121B" },
  { slug: "controller", name: "Controller", icon: "game", color: "#6366F1" },
  { slug: "microphone", name: "Microphone", icon: "mic", color: "#EC4899" },
];

/* 10 transparent photos cover every category: related categories share one */
const PHOTO: Record<string, string> = {
  laptop: "laptop", desktop: "desktop", casing: "desktop", "power-supply": "desktop", ups: "desktop", "case-fan": "desktop",
  processor: "cpu", "cpu-cooler": "cpu", "graphics-card": "gpu",
  motherboard: "motherboard", "wifi-adapter": "motherboard", "pc-accessory": "motherboard",
  ram: "ram", ssd: "ssd", hdd: "ssd", monitor: "monitor", software: "monitor",
  "keyboard-mouse": "keyboard", "mouse-pad": "keyboard", controller: "keyboard",
  headset: "headset", microphone: "headset",
};

/* photos that exist in /public/products (credits in public/products/CREDITS.md) */
const READY = new Set<string>(["laptop", "desktop", "cpu", "gpu", "motherboard", "ram", "ssd", "monitor", "keyboard", "headset"]);

export const catBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

/* category name → icon for the 1,200+ real categories that aren't in CATEGORIES */
const ICON_WORDS: [RegExp, IconKey, string][] = [
  [/laptop|notebook/i, "lap", "#38BDF8"], [/desktop|pc deal|mini pc|all.in.one/i, "desk", "#A855F7"],
  [/processor|cpu(?! cooler)/i, "cpu", "#E3121B"], [/graphics|gpu|vga/i, "gpu", "#22C55E"], [/motherboard/i, "mb", "#0EA5E9"],
  [/\bram\b|memory/i, "ram", "#7C3AED"], [/ssd|nvme/i, "ssd", "#F97316"], [/hdd|hard dis/i, "hdd", "#64748B"],
  [/monitor|display|tv/i, "mon", "#1D4ED8"], [/power supply|psu/i, "psu", "#FFB020"], [/casing|case(?! fan)/i, "case", "#94A3B8"],
  [/ups|ips|power strip/i, "ups", "#EAB308"], [/keyboard|mouse(?! pad)|combo/i, "kb", "#16A34A"], [/mouse pad/i, "pad", "#E3121B"],
  [/headset|headphone|earphone|earbud|speaker/i, "head", "#EC4899"], [/cooler|thermal/i, "cooler", "#2DD4BF"],
  [/fan/i, "fan", "#A855F7"], [/router|wifi|network|switch/i, "wifi", "#22C55E"], [/gamepad|controller/i, "game", "#6366F1"],
  [/microphone|\bmic\b/i, "mic", "#EC4899"], [/software|windows|antivirus/i, "os", "#0EA5E9"],
];

/** the product's category for display: a known one, else a stand-in built from the real category name */
export function catOf(p: Pick<Product, "cat" | "catName">): Category {
  const known = catBySlug(p.cat);
  if (known) return known;
  const name = p.catName ?? "Products";
  const hit = ICON_WORDS.find(([re]) => re.test(name));
  return { slug: p.cat || "all", name, icon: hit?.[1] ?? "tool", color: hit?.[2] ?? "#E3121B" };
}

/* [brand, model, base price, spec line, colours (the first one is the default)] */
type Model = [string, string, number, string, string[]?];
/* [name suffix, spec suffix, price multiplier, option value (defaults to the name suffix)] */
type Variant = [string, string, number, string?];

/* `option` names what the variants differ by, e.g. "Capacity" */
const SEED: Record<string, { models: Model[]; variants?: Variant[]; option?: string }> = {
  laptop: {
    models: [
      ["ASUS", "TUF Gaming A15 Ryzen 7 7435HS RTX 4050", 118000, '15.6" FHD 144Hz', ["Graphite Black", "Jaeger Gray"]],
      ["ASUS", "Vivobook 15 Core i5-1335U", 64500, '15.6" FHD IPS', ["Quiet Blue", "Cool Silver"]],
      ["Lenovo", "IdeaPad Slim 3 Ryzen 5 7520U", 56000, '15.6" FHD', ["Arctic Grey", "Abyss Blue"]],
      ["Lenovo", "LOQ 15IRX9 Core i5-13450HX RTX 4060", 142000, '15.6" FHD 144Hz'],
      ["HP", "Victus 15 Core i5-12450H RTX 3050", 98000, '15.6" FHD 144Hz'],
      ["HP", "Pavilion x360 14 Core i5-1335U", 82000, '14" FHD Touch 2-in-1'],
      ["Dell", "Inspiron 15 3530 Core i5-1334U", 71500, '15.6" FHD 120Hz'],
      ["Acer", "Nitro V 15 Core i5-13420H RTX 4050", 112000, '15.6" FHD 144Hz'],
      ["MSI", "Katana A15 AI Ryzen 7 8845HS RTX 4060", 165000, '15.6" FHD 144Hz'],
    ],
    variants: [["16GB RAM 512GB SSD", "16GB · 512GB SSD", 1, "16GB / 512GB"], ["16GB RAM 1TB SSD", "16GB · 1TB SSD", 1.08, "16GB / 1TB"]],
    option: "RAM / Storage",
  },
  desktop: {
    models: [
      ["HP", "Pro Tower 280 G9 Core i5-12400", 62000, "Win11 · Keyboard & Mouse"],
      ["Dell", "OptiPlex 7010 Tower Core i7-13700", 98000, "Win11 Pro · 3Y warranty"],
      ["Lenovo", "ThinkCentre neo 50t Core i3-13100", 48000, "DOS · Keyboard & Mouse"],
      ["Acer", "Aspire XC-1780 Core i5-13400", 58500, "Win11 · Compact tower"],
      ["ASUS", "NUC 14 Essential N250 Mini PC", 32000, "Mini PC · VESA mount"],
      ["HP", "All-in-One 24 Core i5-1335U", 86000, '23.8" FHD AIO'],
    ],
    variants: [["8GB RAM 512GB SSD", "8GB · 512GB SSD", 1, "8GB / 512GB"], ["16GB RAM 1TB SSD", "16GB · 1TB SSD", 1.12, "16GB / 1TB"]],
    option: "RAM / Storage",
  },
  processor: {
    models: [
      ["AMD", "Ryzen 5 5600G Processor", 13800, "6C/12T · Radeon Graphics · AM4"],
      ["AMD", "Ryzen 5 7600 Processor", 21500, "6C/12T · 5.1GHz · AM5"],
      ["AMD", "Ryzen 5 9600X Processor", 29500, "6C/12T · 5.4GHz · AM5"],
      ["AMD", "Ryzen 7 7700 Processor", 32000, "8C/16T · 5.3GHz · AM5"],
      ["AMD", "Ryzen 7 7800X3D Processor", 48500, "8C/16T · 3D V-Cache · AM5"],
      ["AMD", "Ryzen 7 9700X Processor", 41000, "8C/16T · 5.5GHz · AM5"],
      ["AMD", "Ryzen 9 9900X Processor", 58000, "12C/24T · 5.6GHz · AM5"],
      ["Intel", "Core i3-14100 Processor", 16200, "4C/8T · 4.7GHz · LGA1700"],
      ["Intel", "Core i5-12400F Processor", 13500, "6C/12T · 4.4GHz · LGA1700"],
      ["Intel", "Core i5-14400F Processor", 22500, "10C/16T · 4.7GHz · LGA1700"],
      ["Intel", "Core i7-14700K Processor", 47000, "20C/28T · 5.6GHz · LGA1700"],
      ["Intel", "Core Ultra 5 245K Processor", 34500, "14C/14T · 5.2GHz · LGA1851"],
      ["Intel", "Core Ultra 7 265K Processor", 46500, "20C/20T · 5.5GHz · LGA1851"],
      ["Intel", "Core i9-14900K Processor", 66000, "24C/32T · 6.0GHz · LGA1700"],
    ],
  },
  "graphics-card": {
    models: [
      ["ASUS", "TUF Gaming GeForce RTX 5060 8GB", 45000, "GDDR7 · DLSS 4"],
      ["MSI", "GeForce RTX 5060 Ti Ventus 2X 16GB", 62000, "GDDR7 · DLSS 4"],
      ["GIGABYTE", "GeForce RTX 5070 Windforce OC 12GB", 82000, "GDDR7 · DLSS 4"],
      ["ASUS", "Prime GeForce RTX 5070 Ti 16GB", 118000, "GDDR7 · DLSS 4"],
      ["MSI", "GeForce RTX 5080 Gaming Trio 16GB", 172000, "GDDR7 · DLSS 4"],
      ["GIGABYTE", "Radeon RX 9060 XT Gaming OC 16GB", 52000, "GDDR6 · FSR 4"],
      ["ASUS", "Dual Radeon RX 7600 8GB", 34000, "GDDR6 · FSR 3"],
      ["MSI", "GeForce RTX 3050 Ventus 2X 6GB", 24500, "GDDR6 · DLSS"],
      ["GIGABYTE", "Radeon RX 9070 XT Gaming OC 16GB", 96000, "GDDR6 · FSR 4"],
      ["ASUS", "ROG Astral GeForce RTX 5090 32GB", 365000, "GDDR7 · DLSS 4"],
      ["Zotac", "Gaming GeForce RTX 5060 Twin Edge 8GB", 42500, "GDDR7 · DLSS 4"],
      ["Sapphire", "Pulse Radeon RX 9070 16GB", 86000, "GDDR6 · FSR 4"],
    ],
  },
  motherboard: {
    models: [
      ["ASUS", "TUF Gaming B650-Plus WiFi", 27500, "AM5 · DDR5 · ATX"],
      ["ASUS", "Prime B760M-A WiFi D4", 17800, "LGA1700 · DDR4 · mATX"],
      ["MSI", "PRO B760M-A WiFi", 19500, "LGA1700 · DDR5 · mATX"],
      ["MSI", "MAG B650 Tomahawk WiFi", 29000, "AM5 · DDR5 · ATX"],
      ["MSI", "B450M-A Pro Max II", 8500, "AM4 · DDR4 · mATX"],
      ["GIGABYTE", "B650M Gaming X AX", 21000, "AM5 · DDR5 · mATX"],
      ["GIGABYTE", "Z790 Aorus Elite AX", 36500, "LGA1700 · DDR5 · ATX"],
      ["GIGABYTE", "H610M S2H DDR4", 9800, "LGA1700 · DDR4 · mATX"],
      ["ASRock", "B650M Pro RS WiFi", 18500, "AM5 · DDR5 · mATX"],
      ["ASRock", "A620M-HDV/M.2", 11500, "AM5 · DDR5 · mATX"],
      ["ASUS", "ROG Strix X870-A Gaming WiFi", 52000, "AM5 · DDR5 · ATX"],
      ["MSI", "PRO Z890-P WiFi", 33500, "LGA1851 · DDR5 · ATX"],
    ],
  },
  ram: {
    models: [
      ["Corsair", "Vengeance DDR5 6000MHz", 6800, "CL30 · Black"],
      ["G.Skill", "Trident Z5 RGB DDR5 6000MHz", 8200, "CL30 · RGB"],
      ["Kingston", "Fury Beast DDR5 5600MHz", 6200, "CL36 · Black"],
      ["TeamGroup", "T-Force Delta RGB DDR5 6000MHz", 7400, "CL38 · RGB"],
      ["ADATA", "XPG Lancer DDR5 6000MHz", 6600, "CL30 · Black"],
      ["Corsair", "Vengeance LPX DDR4 3200MHz", 3800, "CL16 · Black"],
    ],
    variants: [["16GB (1x16GB)", "16GB", 1], ["32GB (2x16GB)", "32GB kit", 2.05]],
    option: "Capacity",
  },
  ssd: {
    models: [
      ["Samsung", "990 EVO Plus NVMe M.2 SSD", 9800, "PCIe 4.0 · 7250MB/s"],
      ["Kingston", "NV3 NVMe M.2 SSD", 6500, "PCIe 4.0 · 6000MB/s"],
      ["WD", "Black SN850X NVMe M.2 SSD", 12500, "PCIe 4.0 · 7300MB/s"],
      ["Crucial", "P3 Plus NVMe M.2 SSD", 6900, "PCIe 4.0 · 5000MB/s"],
      ["ADATA", "Legend 860 NVMe M.2 SSD", 6200, "PCIe 4.0 · 6000MB/s"],
      ["Samsung", "870 EVO 2.5\" SATA SSD", 8200, "SATA III · 560MB/s"],
    ],
    variants: [["500GB", "500GB", 0.62], ["1TB", "1TB", 1], ["2TB", "2TB", 1.85]],
    option: "Capacity",
  },
  monitor: {
    models: [
      ["ASUS", 'TUF Gaming VG249Q3A 24" 180Hz', 18500, "FHD · Fast IPS · 1ms"],
      ["ASUS", 'ROG Strix XG27ACS 27" 180Hz', 38500, "QHD · Fast IPS · 1ms"],
      ["LG", '24MR400 24" 100Hz', 11500, "FHD · IPS · FreeSync"],
      ["LG", 'UltraGear 27GS75Q 27" 180Hz', 36000, "QHD · IPS · 1ms"],
      ["Samsung", 'Odyssey G5 32" 165Hz Curved', 42000, "QHD · VA · 1000R"],
      ["Samsung", 'ViewFinity S8 27" 4K', 46500, "UHD · IPS · HDR10"],
      ["Dell", 'SE2425H 24" 75Hz', 12800, "FHD · VA"],
      ["Dell", 'U2724D UltraSharp 27"', 58000, "QHD · IPS Black · USB-C"],
      ["AOC", '24G4 24" 180Hz', 17200, "FHD · Fast IPS · 1ms"],
      ["MSI", 'MAG 274QRF QD E2 27" 180Hz', 39500, "QHD · Rapid IPS · QD"],
      ["ASUS", 'ProArt PA278QV 27"', 42000, "QHD · IPS · 100% sRGB"],
      ["GIGABYTE", 'G34WQC A 34" Ultrawide 144Hz', 52500, "UWQHD · VA · Curved"],
    ],
  },
  "power-supply": {
    models: [
      ["Corsair", "RM750e 750W 80+ Gold", 12800, "Fully modular · ATX 3.1"],
      ["Corsair", "CX650 650W 80+ Bronze", 7800, "Non-modular"],
      ["Antec", "CSK550 550W 80+ Bronze", 5600, "Non-modular"],
      ["Antec", "NeoECO NE850G M 850W 80+ Gold", 13500, "Fully modular · ATX 3.1"],
      ["MSI", "MAG A650BN 650W 80+ Bronze", 6400, "Non-modular"],
      ["MSI", "MPG A1000G PCIE5 1000W 80+ Gold", 21500, "Fully modular · PCIe 5.0"],
      ["GIGABYTE", "UD750GM 750W 80+ Gold", 11200, "Fully modular"],
      ["Thermaltake", "Toughpower GF A3 850W", 14200, "Fully modular · ATX 3.0"],
      ["Deepcool", "PK650D 650W 80+ Bronze", 6200, "Non-modular"],
      ["Cooler Master", "MWE Gold 850 V2", 13800, "Fully modular"],
    ],
  },
  casing: {
    models: [
      ["Lian Li", "O11 Dynamic EVO Mid Tower", 17500, "ATX · Dual chamber", ["Black", "White"]],
      ["NZXT", "H5 Flow Mid Tower", 11500, "ATX · Mesh front", ["Black", "White"]],
      ["Corsair", "3500X ARGB Mid Tower", 12800, "ATX · 3x ARGB fans", ["Black", "White"]],
      ["Antec", "C8 ARGB Full Tower", 14500, "E-ATX · Panoramic glass"],
      ["Deepcool", "CH560 Digital Mid Tower", 10800, "ATX · Temp display"],
      ["Montech", "Air 903 Max Mid Tower", 9800, "E-ATX · 4 fans"],
      ["Thermaltake", "View 170 TG ARGB", 6800, "mATX · Tempered glass"],
      ["Cooler Master", "MasterBox Q300L", 5200, "mATX · Compact"],
      ["Gamdias", "Aura GC2 Mid Tower", 4200, "ATX · Budget"],
      ["Fractal", "North Mid Tower Charcoal", 16800, "ATX · Walnut front"],
    ],
  },
  ups: {
    models: [
      ["APC", "Back-UPS BX650LI-MS 650VA", 6200, "Offline · 390W"],
      ["APC", "Back-UPS BX1100C-IN 1100VA", 9800, "Line-interactive · 660W"],
      ["Power Guard", "PG1200VA Offline UPS", 5400, "Offline · 720W"],
      ["Maxgreen", "MG-LI-EAP-1200VA", 5800, "Line-interactive · 720W"],
      ["Apollo", "1065VA Line Interactive UPS", 6500, "Line-interactive · 600W"],
      ["Prolink", "PRO1201SFC 1200VA", 7200, "Line-interactive · 720W"],
      ["APC", "Easy UPS SRV2KI 2KVA Online", 38500, "Online · 1600W"],
      ["Power Guard", "PG3KVA Online UPS", 52000, "Online · 2400W"],
    ],
  },
  "keyboard-mouse": {
    models: [
      ["Logitech", "G102 Lightsync Gaming Mouse", 1800, "8000 DPI · RGB", ["Black", "White", "Lilac"]],
      ["Logitech", "G Pro X Superlight 2 Wireless Mouse", 15500, "32K DPI · 60g", ["Black", "White", "Magenta"]],
      ["Logitech", "MK270 Wireless Keyboard & Mouse Combo", 2600, "2.4GHz · Full size"],
      ["Razer", "Huntsman Mini Keyboard", 11500, "60% · Optical switches"],
      ["Razer", "DeathAdder Essential Mouse", 2200, "6400 DPI · Wired", ["Black", "White"]],
      ["Fantech", "MAXFIT61 Mechanical Keyboard", 3800, "60% · Hot-swap"],
      ["Fantech", "Helios XD3 Wireless Mouse", 2900, "16K DPI · Tri-mode", ["Black", "White", "Mint Green"]],
      ["Redragon", "K552 Kumara Mechanical Keyboard", 3400, "TKL · Red switch"],
      ["HyperX", "Alloy Origins Core Keyboard", 8900, "TKL · HyperX Red"],
      ["A4Tech", "Bloody B930 RGB Keyboard", 5200, "Full size · Light strike"],
      ["Rapoo", "8000M Wireless Combo", 2100, "2.4GHz · Silent"],
      ["Corsair", "K70 RGB Pro Keyboard", 15800, "Full size · Cherry MX"],
    ],
  },
  headset: {
    models: [
      ["HyperX", "Cloud III Gaming Headset", 9800, "53mm drivers · DTS:X", ["Black", "Red"]],
      ["HyperX", "Cloud Stinger 2 Core", 4200, "40mm drivers · Wired"],
      ["Logitech", "G435 Lightspeed Wireless Headset", 7500, "Bluetooth · 165g", ["Black", "Off-White", "Blue"]],
      ["Logitech", "G Pro X 2 Wireless Headset", 26500, "Graphene drivers"],
      ["Razer", "BlackShark V2 X", 5600, "7.1 Surround · Wired"],
      ["Razer", "Kraken V4 X", 7900, "RGB · USB"],
      ["Fantech", "HG20 Chief II", 1900, "RGB · 7.1 Virtual"],
      ["Corsair", "HS55 Stereo Headset", 5400, "50mm drivers · Wired"],
      ["SteelSeries", "Arctis Nova 1", 6800, "Multi-platform · Wired"],
      ["Havit", "H2002d Gaming Headset", 2400, "3.5mm · Wired"],
    ],
  },
  "cpu-cooler": {
    models: [
      ["Deepcool", "AK400 Digital CPU Air Cooler", 4200, "Air · 120mm · AM5/LGA1700"],
      ["Deepcool", "LS720 SE 360mm AIO Liquid Cooler", 11500, "AIO · 360mm · ARGB"],
      ["Cooler Master", "Hyper 212 Halo Black CPU Cooler", 3900, "Air · 120mm ARGB"],
      ["Thermalright", "Assassin X 120 Refined SE CPU Cooler", 2400, "Air · 120mm"],
      ["Lian Li", "Galahad II Trinity 360 AIO Cooler", 17500, "AIO · 360mm · ARGB"],
      ["NZXT", "Kraken 240 RGB AIO Cooler", 15800, "AIO · 240mm · LCD"],
      ["Corsair", "Nautilus 240 RS ARGB AIO Cooler", 10800, "AIO · 240mm"],
      ["ID-Cooling", "SE-214-XT ARGB CPU Cooler", 1900, "Air · 120mm"],
    ],
  },
  hdd: {
    models: [
      ["Seagate", 'BarraCuda 3.5" SATA HDD', 5200, "7200RPM · 256MB cache"],
      ["WD", 'Blue 3.5" SATA HDD', 4800, "5400RPM · 64MB cache"],
      ["Toshiba", 'P300 3.5" SATA HDD', 4900, "7200RPM · 64MB cache"],
    ],
    variants: [["1TB", "1TB", 1], ["2TB", "2TB", 1.35], ["4TB", "4TB", 2.1]],
    option: "Capacity",
  },
  software: {
    models: [
      ["Microsoft", "Windows 11 Home 64-bit OEM", 14500, "Lifetime · 1 PC"],
      ["Microsoft", "Windows 11 Pro 64-bit OEM", 18500, "Lifetime · 1 PC"],
      ["Microsoft", "Office Home 2024", 16500, "Lifetime · 1 PC"],
      ["Microsoft", "365 Personal 1 Year", 7200, "Subscription · 1 user"],
      ["Kaspersky", "Standard Antivirus 1 User 1 Year", 1200, "Antivirus"],
      ["ESET", "NOD32 Antivirus 1 User 1 Year", 1100, "Antivirus"],
    ],
  },
  "case-fan": {
    models: [
      ["ARCTIC", "P12 PWM PST 120mm Case Fan", 950, "120mm · 1800RPM"],
      ["ARCTIC", "P12 Pro PST 120mm Case Fan 5 Pack", 4800, "120mm · 5 pack"],
      ["Lian Li", "UNI FAN SL-INF 120 ARGB 3 Pack", 9800, "120mm · daisy-chain"],
      ["Montech", "AX120 PRO ARGB Case Fan 3 Pack", 3600, "120mm · ARGB"],
      ["Montech", "RX120 PRO ARGB Reverse Case Fan", 1100, "120mm · reverse blade"],
      ["Deepcool", "FC120 ARGB Case Fan 3 in 1", 3200, "120mm · ARGB"],
      ["Corsair", "iCUE LINK RX140 RGB Case Fan", 4200, "140mm · RGB"],
      ["ID-Cooling", "AS-140-K 140mm Case Fan", 900, "140mm · Black"],
    ],
  },
  "wifi-adapter": {
    models: [
      ["TP-Link", "Archer TX20E AX1800 PCIe WiFi 6 Adapter", 3900, "WiFi 6 · BT 5.2"],
      ["TP-Link", "Archer T3U Plus AC1300 USB WiFi Adapter", 1900, "Dual band · USB"],
      ["ASUS", "PCE-AXE58BT WiFi 6E PCIe Adapter", 5800, "WiFi 6E · BT 5.2"],
      ["Mercusys", "MA30H AC1300 USB WiFi Adapter", 1250, "Dual band · USB"],
      ["Tenda", "U9 AC650 USB WiFi Adapter", 850, "Dual band · USB"],
      ["TP-Link", "Archer TBE400E WiFi 7 PCIe Adapter", 7200, "WiFi 7 · BT 5.4"],
    ],
  },
  "pc-accessory": {
    models: [
      ["ARCTIC", "MX-6 Thermal Paste 4g", 850, "Thermal compound"],
      ["Thermal Grizzly", "Kryonaut Thermal Paste 1g", 1200, "Thermal compound"],
      ["Lian Li", "Strimer Plus V2 24-Pin RGB Cable", 5200, "ARGB extension cable"],
      ["Cooler Master", "ELV8 GPU Support Bracket", 2100, "Anti-sag bracket"],
      ["Orico", "M.2 NVMe SSD Enclosure", 1800, "USB-C · 10Gbps"],
      ["Ugreen", "4-Port USB 3.0 PCIe Card", 1600, "Expansion card"],
    ],
  },
  "mouse-pad": {
    models: [
      ["Logitech", "G240 Cloth Gaming Mouse Pad", 1300, "340×280mm"],
      ["Razer", "Gigantus V2 XXL Mouse Pad", 3200, "940×410mm"],
      ["SteelSeries", "QcK Heavy XXL Mouse Pad", 4200, "900×400mm"],
      ["Fantech", "MP905 Vigil RGB Mouse Pad", 1500, "RGB · 900×300mm"],
      ["HyperX", "Pulsefire Mat XL Mouse Pad", 2600, "900×420mm"],
    ],
  },
  controller: {
    models: [
      ["Sony", "DualSense Wireless Controller", 8200, "PS5 · PC", ["White", "Midnight Black", "Cosmic Red", "Galactic Purple"]],
      ["Microsoft", "Xbox Wireless Controller", 6500, "Xbox · PC · Bluetooth", ["Carbon Black", "Robot White", "Shock Blue", "Velocity Green"]],
      ["Fantech", "EOS Pro WGP13 Wireless Controller", 2800, "PC · Android"],
      ["Logitech", "F310 Wired Gamepad", 2400, "PC · USB"],
      ["8BitDo", "Ultimate 2C Wireless Controller", 3600, "PC · Switch"],
    ],
  },
  microphone: {
    models: [
      ["HyperX", "QuadCast S RGB USB Microphone", 14500, "USB · 4 polar patterns"],
      ["HyperX", "SoloCast USB Microphone", 5200, "USB · Cardioid"],
      ["Fifine", "AmpliGame A8 RGB Microphone", 3400, "USB · RGB"],
      ["Razer", "Seiren Mini Microphone", 4800, "USB · Supercardioid"],
      ["Maono", "PD200X Dynamic Microphone", 6800, "USB / XLR"],
    ],
  },
};

/* Deterministic pseudo-random in [0,1) so server and client render the same catalog */
const rnd = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const slugify = (s: string) => s.toLowerCase().replace(/["']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const round = (n: number) => Math.round(n / 100) * 100;

function build(): Product[] {
  const out: Product[] = [];
  const add = (p: Omit<Product, "id" | "slug" | "old" | "condition" | "stock">) => {
    const id = out.length + 1;
    const r = rnd(id);
    out.push({
      ...p,
      id,
      slug: `${slugify(p.name)}-${id}`,
      old: r < 0.45 ? round(p.price * (1.06 + rnd(id + 7) * 0.14)) : undefined,
      condition: r > 0.93 ? "Refurbished" : r > 0.86 ? "Open Box" : "New",
      stock: rnd(id + 3) > 0.9 ? "Out of stock" : rnd(id + 3) > 0.78 ? "Pre-order" : "In stock",
    });
  };
  // other colours are numbered after the whole catalogue, so the ids of the default colour stay put
  const recolor: [Product, string, string][] = [];
  for (const c of CATEGORIES) {
    const { models, variants = [["", "", 1] as Variant], option } = SEED[c.slug];
    for (const [brand, model, base, spec, colors = []] of models) {
      for (const [vName, vSpec, mul, vValue = vName] of variants) {
        const options: Record<string, string> = {};
        if (option && vName) options[option] = vValue;
        if (colors.length) options.Color = colors[0];
        add({
          name: `${brand} ${model}${vName ? " " + vName : ""}`,
          cat: c.slug,
          brand,
          spec: vSpec ? `${spec} · ${vSpec}` : spec,
          price: round(base * mul),
          group: `${c.slug}|${brand} ${model}`,
          variant: [vName, colors[0]].filter(Boolean).join(" · "),
          options: Object.keys(options).length ? options : undefined,
          image: READY.has(PHOTO[c.slug]) ? `/products/${PHOTO[c.slug]}.png` : undefined,
        });
        for (const color of colors.slice(1)) recolor.push([out[out.length - 1], vName, color]);
      }
    }
  }
  for (const [p, vName, color] of recolor) {
    add({ ...p, name: `${p.name} ${color}`, variant: [vName, color].filter(Boolean).join(" · "), options: { ...p.options, Color: color } });
  }
  return out;
}

export const PRODUCTS = build();
export const productById = new Map(PRODUCTS.map((p) => [p.id, p]));
export const productBySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));
export const productHref = (p: Product) => `/${p.slug}`;
export const countIn = (slug: string) => PRODUCTS.filter((p) => p.cat === slug).length;
export const stockClass = (s: Stock) => (s === "In stock" ? "ok" : s === "Pre-order" ? "pre" : "no");
