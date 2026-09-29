import { clash, ddrOf, power, socketOf, wattOf, type Build } from "./builder";
import { PRODUCTS, type Product } from "./products";

export type CpuPref = "any" | "amd" | "intel";
export type GpuPref = "any" | "nvidia" | "amd" | "none";
export type SizePref = "any" | "small" | "medium" | "large";
export type Prefs = { budget: number; cpu: CpuPref; cpuSeries: string[]; gpu: GpuPref; gpuSeries: string[]; size: SizePref };

export const BUDGETS = [45000, 55000, 65000, 80000, 100000, 120000, 150000, 180000, 220000, 280000, 350000, 500000];

/* series for the "Advanced" option, matched against product names */
export const CPU_SERIES: Record<"amd" | "intel", [string, RegExp][]> = {
  amd: [["Ryzen 9000", /Ryzen \d 9\d{3}/], ["Ryzen 7000", /Ryzen \d 7\d{3}/], ["Ryzen 5000", /Ryzen \d 5\d{3}/]],
  intel: [["Core Ultra (Series 2)", /Core Ultra/], ["Core 14th Gen", /i\d-14\d{3}/], ["Core 12th Gen", /i\d-12\d{3}/]],
};
export const GPU_SERIES: Record<"nvidia" | "amd", [string, RegExp][]> = {
  nvidia: [["GeForce RTX 50 Series", /RTX 50\d0/], ["GeForce RTX 30 Series", /RTX 30\d0/]],
  amd: [["Radeon RX 9000 Series", /RX 90\d0/], ["Radeon RX 7000 Series", /RX 7\d00/]],
};

/* relative performance, used to rank candidate builds (gaming-weighted) */
const CPU_SCORE: [RegExp, number][] = [
  [/14900K/, 95], [/7800X3D/, 96], [/9900X/, 90], [/14700K/, 86], [/265K/, 85], [/9700X/, 76], [/245K/, 70],
  [/7700\b/, 68], [/9600X/, 66], [/14400F/, 60], [/7600\b/, 56], [/12400F/, 46], [/5600G/, 40], [/14100/, 36],
];
const GPU_SCORE: [RegExp, number][] = [
  [/5090/, 140], [/5080/, 100], [/5070 Ti/, 88], [/9070 XT/, 85], [/9070/, 78], [/5070/, 70],
  [/5060 Ti/, 58], [/9060 XT/, 55], [/5060/, 45], [/RX 7600/, 35], [/3050/, 20],
];
const score = (table: [RegExp, number][], p?: Product) => (p ? table.find(([re]) => re.test(p.name))?.[1] ?? 30 : 0);

const buyable = (cat: string) => PRODUCTS.filter((p) => p.cat === cat && p.stock !== "Out of stock");
const cheapest = (list: Product[]) => [...list].sort((a, b) => a.price - b.price)[0];
const hasIGPU = (cpu: Product) => !/\d{4,5}F\b/.test(cpu.name);
const needsCooler = (cpu: Product) => /X3D|\d{4}X\b|\d{3,5}K\b|Ultra/.test(cpu.name);
const CASE_FORM = { small: /mATX/, medium: /^ATX/, large: /E-ATX/ } as const;

export type Result = { build: Build; total: number; parts: Product[] };

/** Search CPU × GPU pairs, complete each with the cheapest compatible parts, keep the fastest that fits the budget. */
export function generate(pr: Prefs): Result | null {
  let cpus = buyable("processor");
  if (pr.cpu !== "any") cpus = cpus.filter((p) => p.brand.toLowerCase() === pr.cpu);
  if (pr.cpu !== "any" && pr.cpuSeries.length) cpus = cpus.filter((p) => CPU_SERIES[pr.cpu as "amd" | "intel"].some(([n, re]) => pr.cpuSeries.includes(n) && re.test(p.name)));

  let gpus: (Product | undefined)[] = buyable("graphics-card");
  if (pr.gpu === "nvidia") gpus = gpus.filter((p) => /RTX|GTX/.test(p!.name));
  if (pr.gpu === "amd") gpus = gpus.filter((p) => /Radeon/.test(p!.name));
  if ((pr.gpu === "nvidia" || pr.gpu === "amd") && pr.gpuSeries.length) gpus = gpus.filter((p) => GPU_SERIES[pr.gpu as "nvidia" | "amd"].some(([n, re]) => pr.gpuSeries.includes(n) && re.test(p!.name)));
  if (pr.gpu === "none") gpus = [undefined];
  else if (pr.gpu === "any") gpus = [undefined, ...gpus];

  const boards = buyable("motherboard"), rams = buyable("ram"), ssds = buyable("ssd"), psus = buyable("power-supply"), coolers = buyable("cpu-cooler");
  const cases = buyable("casing").filter((c) => pr.size === "any" || CASE_FORM[pr.size].test(c.spec));

  let best: (Result & { score: number }) | null = null;
  for (const cpu of cpus) {
    for (const gpu of gpus) {
      if (!gpu && !hasIGPU(cpu)) continue;
      // avoid lopsided pairings (e.g. an entry i3 driving an RTX 5090)
      if (gpu && score(CPU_SCORE, cpu) < score(GPU_SCORE, gpu) * 0.55) continue;
      const b: Build = { cpu: [{ id: cpu.id, qty: 1 }] };
      if (gpu) b.gpu = [{ id: gpu.id, qty: 1 }];

      const chassis = cheapest(cases);
      if (!chassis) return null;
      b.chassis = [{ id: chassis.id, qty: 1 }];
      const mb = cheapest(boards.filter((m) => socketOf(m) === socketOf(cpu) && !clash(b, "motherboard", m)));
      if (!mb) continue;
      b.motherboard = [{ id: mb.id, qty: 1 }];

      const bigRam = pr.budget >= 90000;
      const ram = cheapest(rams.filter((r) => ddrOf(r) === ddrOf(mb) && (bigRam ? /32GB/.test(r.name) : /16GB/.test(r.name))))
        ?? cheapest(rams.filter((r) => ddrOf(r) === ddrOf(mb)));
      if (!ram) continue;
      b.memory = [{ id: ram.id, qty: 1 }];

      const size = pr.budget >= 150000 ? /2TB/ : pr.budget >= 60000 ? /1TB/ : /500GB/;
      const ssd = cheapest(ssds.filter((s) => /NVMe/.test(s.name) && size.test(s.name))) ?? cheapest(ssds);
      b.ssd = [{ id: ssd.id, qty: 1 }];

      if (needsCooler(cpu)) {
        const pool = cpu.name.match(/i9|Ryzen 9|14700K/) ? coolers.filter((c) => /AIO/.test(c.spec)) : coolers;
        b.cooler = [{ id: cheapest(pool.length ? pool : coolers).id, qty: 1 }];
      }
      const { recommended } = power(b);
      const psu = cheapest(psus.filter((p) => wattOf(p) >= recommended));
      if (!psu) continue;
      b.psu = [{ id: psu.id, qty: 1 }];

      const parts = Object.values(b).flatMap((xs) => xs!.map((x) => PRODUCTS.find((p) => p.id === x.id)!));
      const total = parts.reduce((s, p) => s + p.price, 0);
      if (total > pr.budget) continue;
      // gaming-weighted: a GPU matters most; small bonus for leaving no money unused
      const sc = score(CPU_SCORE, cpu) * 0.35 + score(GPU_SCORE, gpu) * 0.65 + (total / pr.budget) * 3;
      if (!best || sc > best.score) best = { build: b, total, parts, score: sc };
    }
  }
  if (!best) return null;
  const build = upgrade(best.build, pr, { boards, cases, psus, coolers, ssds });
  const parts = Object.values(build).flatMap((xs) => xs!.map((x) => PRODUCTS.find((p) => p.id === x.id)!));
  return { build, total: parts.reduce((s, p) => s + p.price, 0), parts };
}

const idOf = (b: Build, k: keyof Build) => b[k]?.[0]?.id;
const byId = (id?: number) => PRODUCTS.find((p) => p.id === id);

/**
 * Spend what's left of the budget on better supporting parts. Each slot gets a share
 * of the leftover and takes the priciest option that stays compatible and within it.
 */
function upgrade(b0: Build, pr: Prefs, pool: Record<"boards" | "cases" | "psus" | "coolers" | "ssds", Product[]>): Build {
  const b: Build = { ...b0 };
  const totalOf = () => Object.values(b).flatMap((xs) => xs!).reduce((s, x) => s + byId(x.id)!.price, 0);
  const leftover = pr.budget - totalOf();
  if (leftover < 2000) return b;

  const steps: [keyof Build, number, (p: Product) => boolean][] = [
    ["motherboard", 0.3, (m) => { const cpu = byId(idOf(b, "cpu"))!; const ram = byId(idOf(b, "memory"))!; return socketOf(m) === socketOf(cpu) && ddrOf(m) === ddrOf(ram) && !clash(b, "motherboard", m); }],
    ["chassis", 0.2, (c) => (pr.size === "any" || CASE_FORM[pr.size].test(c.spec)) && !clash(b, "chassis", c)],
    ["cooler", 0.2, () => !!b.cooler],
    ["ssd", 0.15, (s) => /NVMe/.test(s.name)],
    ["psu", 0.15, (p) => wattOf(p) >= power(b).recommended],
  ];
  const poolOf: Record<string, Product[]> = { motherboard: pool.boards, chassis: pool.cases, cooler: pool.coolers, ssd: pool.ssds, psu: pool.psus };

  for (const [k, share, ok] of steps) {
    const cur = byId(idOf(b, k));
    if (!cur) continue;
    const room = Math.min(leftover * share, pr.budget - totalOf());
    const pick = poolOf[k].filter((p) => ok(p) && p.price > cur.price && p.price - cur.price <= room).sort((a, z) => z.price - a.price)[0];
    if (pick) b[k] = [{ id: pick.id, qty: 1 }];
  }
  return b;
}
