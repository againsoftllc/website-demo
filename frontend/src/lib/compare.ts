import { catBySlug, type Product } from "./products";

/* Label each " · " part of a spec string so different products line up in rows. */
const RULES: [RegExp, string][] = [
  [/\d+C\/\d+T/, "Cores / Threads"],
  [/GHz\b(?!.*2\.4)/, "Boost clock"],
  [/^(AM4|AM5|LGA\d+)$/, "Socket"],
  [/^GDDR\d/, "Video memory"],
  [/^DDR\d$/, "Memory type"],
  [/^(E-ATX|mATX|ATX)$/, "Form factor"],
  [/DLSS|FSR/, "Upscaling"],
  [/Graphics$/, "Integrated graphics"],
  [/^CL\d+/, "CAS latency"],
  [/^\d+(GB|TB)( kit)?$/, "Capacity"],
  [/PCIe \d|SATA/, "Interface"],
  [/MB\/s/, "Read speed"],
  [/^\d+Hz$|\d+Hz$/, "Refresh rate"],
  [/^(FHD|QHD|UHD|UWQHD)/, "Resolution"],
  [/IPS|VA\b|OLED/, "Panel"],
  [/\d+(\.\d+)?ms$/, "Response time"],
  [/\d+(\.\d+)?"/, "Display"],
  [/^\d+RPM/, "Speed"],
  [/^(Air|AIO)$/, "Cooler type"],
  [/^\d+mm( ARGB)?$|^\d+mm$/, "Size"],
  [/×/, "Dimensions"],
  [/WiFi \d/, "WiFi standard"],
  [/^BT |Bluetooth/, "Bluetooth"],
  [/modular/i, "Cabling"],
  [/^(Offline|Online|Line-interactive)$/, "UPS type"],
  [/^\d+W$/, "Output power"],
  [/^(Win11|DOS)/, "Operating system"],
  [/Lifetime|Subscription/, "License"],
  [/USB|Wired|XLR|3\.5mm|2\.4GHz|Tri-mode/, "Connectivity"],
  [/RGB|Black|White|Walnut/i, "Style"],
];

export function specRows(p: Product): [string, string][] {
  const seen = new Map<string, number>();
  return p.spec.split(" · ").map((part) => {
    const base = RULES.find(([re]) => re.test(part))?.[1] ?? "Feature";
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return [n > 1 ? `${base} ${n}` : base, part];
  });
}

export type Row = { label: string; values: (string | null)[] };
export type Section = { title: string; rows: Row[] };

export function sections(products: Product[]): Section[] {
  const specs = products.map((p) => new Map(specRows(p)));
  const labels: string[] = [];
  specs.forEach((m) => m.forEach((_, k) => { if (!labels.includes(k)) labels.push(k); }));
  return [
    {
      title: "General information",
      rows: [
        { label: "Brand", values: products.map((p) => p.brand) },
        { label: "Category", values: products.map((p) => catBySlug(p.cat)?.name ?? p.cat) },
        { label: "Condition", values: products.map((p) => p.condition) },
      ],
    },
    { title: "Specifications", rows: labels.map((l) => ({ label: l, values: specs.map((m) => m.get(l) ?? null) })) },
    {
      title: "Warranty & delivery",
      rows: [
        { label: "Warranty", values: products.map((p) => (p.condition === "New" ? "Official brand warranty" : "6 months store warranty")) },
        { label: "Delivery", values: products.map((p) => (p.stock === "In stock" ? "Dhaka 24h · nationwide 2–3 days" : p.stock === "Pre-order" ? "ETA 7–10 days" : "—")) },
      ],
    },
  ];
}
