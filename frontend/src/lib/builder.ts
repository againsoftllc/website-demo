import type { IconKey } from "./data";
import { PRODUCTS, productById, type Product } from "./products";

export type Tab = "overview" | "components" | "extras" | "peripherals";
export type SlotKey =
  | "chassis" | "cpu" | "cooler" | "motherboard" | "memory" | "gpu" | "psu" | "ssd" | "hdd" | "os"
  | "fans" | "wifi" | "accessories"
  | "monitor" | "mouse" | "keyboard" | "mousepad" | "controller" | "headset" | "mic";

export type Slot = {
  key: SlotKey;
  label: string;
  icon: IconKey;
  tab: Exclude<Tab, "overview">;
  cat: string;
  /** narrows a shared category (keyboard vs mouse) */
  only?: (p: Product) => boolean;
  /** several different products allowed (Add / Added) vs one (Choose) */
  multi: boolean;
  /** shown on Overview even when empty */
  core?: boolean;
};

export const SLOTS: Slot[] = [
  { key: "chassis", label: "Chassis", icon: "case", tab: "components", cat: "casing", multi: false, core: true },
  { key: "cpu", label: "CPU", icon: "cpu", tab: "components", cat: "processor", multi: false, core: true },
  { key: "cooler", label: "CPU Cooler", icon: "cooler", tab: "components", cat: "cpu-cooler", multi: false, core: true },
  { key: "motherboard", label: "Motherboard", icon: "mb", tab: "components", cat: "motherboard", multi: false, core: true },
  { key: "memory", label: "Memory", icon: "ram", tab: "components", cat: "ram", multi: true, core: true },
  { key: "gpu", label: "Graphics Card", icon: "gpu", tab: "components", cat: "graphics-card", multi: false, core: true },
  { key: "psu", label: "PSU", icon: "psu", tab: "components", cat: "power-supply", multi: false, core: true },
  { key: "ssd", label: "SSD", icon: "ssd", tab: "components", cat: "ssd", multi: true, core: true },
  { key: "hdd", label: "HDD", icon: "hdd", tab: "components", cat: "hdd", multi: true },
  { key: "os", label: "Operating System", icon: "os", tab: "components", cat: "software", multi: true },
  { key: "fans", label: "Case Fans", icon: "fan", tab: "extras", cat: "case-fan", multi: true },
  { key: "wifi", label: "WiFi Adapters", icon: "wifi", tab: "extras", cat: "wifi-adapter", multi: false },
  { key: "accessories", label: "Accessories", icon: "tool", tab: "extras", cat: "pc-accessory", multi: true },
  { key: "monitor", label: "Monitors", icon: "mon", tab: "peripherals", cat: "monitor", multi: true },
  { key: "mouse", label: "Mouse", icon: "mouse", tab: "peripherals", cat: "keyboard-mouse", only: (p) => /mouse/i.test(p.name) && !/keyboard|combo/i.test(p.name), multi: false },
  { key: "keyboard", label: "Keyboard", icon: "kb", tab: "peripherals", cat: "keyboard-mouse", only: (p) => /keyboard/i.test(p.name), multi: false },
  { key: "mousepad", label: "Mouse Pad", icon: "pad", tab: "peripherals", cat: "mouse-pad", multi: false },
  { key: "controller", label: "Controller", icon: "game", tab: "peripherals", cat: "controller", multi: true },
  { key: "headset", label: "Headset", icon: "head", tab: "peripherals", cat: "headset", multi: false },
  { key: "mic", label: "Microphone", icon: "mic", tab: "peripherals", cat: "microphone", multi: false },
];
export const slotByKey = new Map(SLOTS.map((s) => [s.key, s]));
export const slotProducts = (s: Slot) => PRODUCTS.filter((p) => p.cat === s.cat && (!s.only || s.only(p)));

export type Pick = { id: number; qty: number };
export type Build = Partial<Record<SlotKey, Pick[]>>;
export type Picked = { slot: Slot; product: Product; qty: number };

export const pickedIn = (b: Build, k: SlotKey): Picked[] =>
  (b[k] ?? []).flatMap((x) => {
    const product = productById.get(x.id);
    return product ? [{ slot: slotByKey.get(k)!, product, qty: x.qty }] : [];
  });
export const allPicked = (b: Build) => SLOTS.flatMap((s) => pickedIn(b, s.key));
const one = (b: Build, k: SlotKey) => pickedIn(b, k)[0]?.product;

/* ---------- spec parsing (from the catalogue's name / spec strings) ---------- */
export const socketOf = (p: Product) => p.spec.match(/\b(AM4|AM5|LGA1700|LGA1851)\b/)?.[1];
export const ddrOf = (p: Product) => `${p.name} ${p.spec}`.match(/\b(DDR4|DDR5)\b/)?.[1];
const formOf = (p: Product) => (/E-ATX/.test(p.spec) ? "E-ATX" : /mATX/.test(p.spec) ? "mATX" : /ATX/.test(p.spec) ? "ATX" : undefined);
const CASE_FITS: Record<string, string[]> = { "E-ATX": ["E-ATX", "ATX", "mATX"], ATX: ["ATX", "mATX"], mATX: ["mATX"] };
export const wattOf = (p: Product) => +(p.name.match(/(\d{3,4})W\b/)?.[1] ?? p.name.match(/\b(\d{3,4})\b/)?.[1] ?? 0);
const modulesOf = (p: Product) => +(p.name.match(/\((\d)x\d+GB\)/)?.[1] ?? 1);
/** Intel "F" parts have no integrated graphics; Ryzen 5000 non-G parts neither (none in catalogue). */
const noIGPU = (p: Product) => /\d{4,5}F\b/.test(p.name);
/** Boxed coolers ship only with non-X Ryzen and non-K Intel parts. */
const noStockCooler = (p: Product) => /X3D|\d{4}X\b|\d{3,5}K\b|Ultra/.test(p.name);

function cpuWatts(p: Product) {
  if (/i9|Ryzen 9/.test(p.name)) return 170;
  if (/i7|Ryzen 7|Ultra 7/.test(p.name)) return 125;
  if (/i3/.test(p.name)) return 60;
  return 90;
}
const GPU_WATTS: [RegExp, number][] = [
  [/5090/, 575], [/5080/, 360], [/5070 Ti/, 300], [/5070/, 250], [/5060 Ti/, 180], [/5060/, 145],
  [/9070 XT/, 304], [/9070/, 220], [/9060 XT/, 160], [/RX 7600/, 165], [/3050/, 70],
];
const gpuWatts = (p: Product) => GPU_WATTS.find(([re]) => re.test(p.name))?.[1] ?? 150;

/** Estimated peak system draw and the PSU size we recommend for it. */
export function power(b: Build) {
  const cpu = one(b, "cpu"), gpu = one(b, "gpu");
  const count = (k: SlotKey) => pickedIn(b, k).reduce((s, x) => s + x.qty * (k === "memory" ? modulesOf(x.product) : 1), 0);
  const draw = 50 + (cpu ? cpuWatts(cpu) : 0) + (gpu ? gpuWatts(gpu) : 0) + count("memory") * 5 + (count("ssd") + count("hdd")) * 7 + count("fans") * 4;
  return { draw, recommended: Math.ceil((draw * 1.4) / 50) * 50 };
}

/** Why `p` would clash with the rest of the build in slot `k` (null = fine). */
export function clash(b: Build, k: SlotKey, p: Product): string | null {
  const cpu = one(b, "cpu"), mb = one(b, "motherboard"), chassis = one(b, "chassis");
  const ram = pickedIn(b, "memory").map((x) => x.product);
  if (k === "cpu" && mb && socketOf(p) !== socketOf(mb)) return `Needs ${socketOf(p)} — your motherboard is ${socketOf(mb)}`;
  if (k === "motherboard") {
    if (cpu && socketOf(p) !== socketOf(cpu)) return `${socketOf(p)} socket — your CPU needs ${socketOf(cpu)}`;
    const d = ram[0] && ddrOf(ram[0]);
    if (d && ddrOf(p) !== d) return `${ddrOf(p)} board — your memory is ${d}`;
    const f = chassis && formOf(chassis);
    if (f && !CASE_FITS[f]?.includes(formOf(p) ?? "")) return `${formOf(p)} won't fit your ${f} case`;
  }
  if (k === "memory" && mb && ddrOf(p) !== ddrOf(mb)) return `${ddrOf(p)} — your motherboard needs ${ddrOf(mb)}`;
  if (k === "chassis" && mb && !CASE_FITS[formOf(p) ?? ""]?.includes(formOf(mb) ?? "")) return `${formOf(p)} case can't hold your ${formOf(mb)} board`;
  if (k === "psu") {
    const { recommended } = power(b);
    if (wattOf(p) && wattOf(p) < recommended) return `${wattOf(p)}W is below the ${recommended}W this build needs`;
  }
  return null;
}

export type Check = { level: "ok" | "warn" | "error"; msg: string };

/** Whole-build checks shown on the Overview. */
export function checks(b: Build): Check[] {
  const out: Check[] = [];
  const cpu = one(b, "cpu"), mb = one(b, "motherboard"), gpu = one(b, "gpu"), psu = one(b, "psu"), chassis = one(b, "chassis");
  const ram = pickedIn(b, "memory");

  if (cpu && mb) out.push(socketOf(cpu) === socketOf(mb)
    ? { level: "ok", msg: `CPU and motherboard share the ${socketOf(cpu)} socket` }
    : { level: "error", msg: `CPU socket ${socketOf(cpu)} doesn't match motherboard ${socketOf(mb)}` });
  if (mb && ram.length) {
    const bad = ram.find((x) => ddrOf(x.product) !== ddrOf(mb));
    out.push(bad ? { level: "error", msg: `${ddrOf(bad.product)} memory won't work in a ${ddrOf(mb)} motherboard` } : { level: "ok", msg: `${ddrOf(mb)} memory matches the motherboard` });
  }
  if (mb && chassis) {
    const fits = CASE_FITS[formOf(chassis) ?? ""]?.includes(formOf(mb) ?? "");
    out.push(fits ? { level: "ok", msg: `${formOf(mb)} motherboard fits the ${formOf(chassis)} case` } : { level: "error", msg: `${formOf(mb)} motherboard doesn't fit a ${formOf(chassis)} case` });
  }
  const modules = ram.reduce((s, x) => s + x.qty * modulesOf(x.product), 0);
  if (modules > 4) out.push({ level: "error", msg: `${modules} memory sticks selected — boards have 4 slots at most` });
  if (cpu && !gpu && noIGPU(cpu)) out.push({ level: "error", msg: `${cpu.name.replace(" Processor", "")} has no integrated graphics — add a graphics card` });
  if (cpu && !pickedIn(b, "cooler").length && noStockCooler(cpu)) out.push({ level: "warn", msg: "This CPU doesn't include a cooler — add a CPU cooler" });
  if (psu) {
    const { recommended } = power(b);
    out.push(wattOf(psu) >= recommended ? { level: "ok", msg: `${wattOf(psu)}W PSU covers the recommended ${recommended}W` } : { level: "error", msg: `${wattOf(psu)}W PSU is below the recommended ${recommended}W` });
  }
  const missing = (["cpu", "motherboard", "memory", "psu", "chassis"] as SlotKey[]).filter((k) => !pickedIn(b, k).length).map((k) => slotByKey.get(k)!.label);
  if (!pickedIn(b, "ssd").length && !pickedIn(b, "hdd").length) missing.push("Storage");
  if (missing.length && allPicked(b).length) out.push({ level: "warn", msg: `Still needed for a working PC: ${missing.join(", ")}` });
  return out;
}

/* ---------- share links: ?b=cpu-12.1,memory-55.2 ---------- */
export const encodeBuild = (b: Build) =>
  SLOTS.flatMap((s) => (b[s.key] ?? []).map((x) => `${s.key}-${x.id}.${x.qty}`)).join(",");
export function decodeBuild(v: string): Build {
  const b: Build = {};
  v.split(",").forEach((part) => {
    const m = part.match(/^([a-z]+)-(\d+)\.(\d+)$/);
    if (!m || !slotByKey.has(m[1] as SlotKey) || !productById.has(+m[2])) return;
    const k = m[1] as SlotKey;
    b[k] = [...(b[k] ?? []), { id: +m[2], qty: Math.min(+m[3] || 1, 8) }];
  });
  return b;
}

export const ASSEMBLY_FEE = 1500;
