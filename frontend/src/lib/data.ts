export const ic = {
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  gpu: '<rect x="2" y="7" width="20" height="10" rx="1"/><circle cx="8" cy="12" r="2.5"/><circle cx="16" cy="12" r="2.5"/>',
  ram: '<rect x="2" y="7" width="20" height="9" rx="1"/><path d="M6 16v3M10 16v3M14 16v3M18 16v3"/>',
  ssd: '<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 12h6"/>',
  mb: '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="5" height="5"/><path d="M15 7h2M15 11h2M7 16h10"/>',
  mon: '<rect x="2" y="3" width="20" height="13" rx="1"/><path d="M8 21h8M12 16v5"/>',
  lap: '<rect x="4" y="4" width="16" height="11" rx="1"/><path d="M2 19h20"/>',
  ups: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="m13 7-3 5h4l-3 5"/>',
  psu: '<rect x="2" y="5" width="20" height="14" rx="1"/><circle cx="9" cy="12" r="3.5"/><path d="M16 9h3M16 12h3M16 15h3"/>',
  case: '<rect x="6" y="2" width="12" height="20" rx="1"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="15" r="2"/>',
  kb: '<rect x="2" y="6" width="20" height="12" rx="1"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  head: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><rect x="2" y="15" width="5" height="6" rx="1"/><rect x="17" y="15" width="5" height="6" rx="1"/>',
  desk: '<rect x="6" y="2" width="12" height="20" rx="1"/><path d="M10 6h4"/>',
} as const;

export type IconKey = keyof typeof ic;

export const FONT = "Plus Jakarta Sans,sans-serif";

/** '৳' + Indian digit grouping (same output as toLocaleString('en-IN')) */
export const tk = (n: number) => {
  const s = String(n);
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return "৳" + (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3);
};

export const pad2 = (n: number) => String(n).padStart(2, "0");

/* menu */
type MegaCol = [string, string[]];
export const MENU: [string, MegaCol[]?][] = [
  ["Laptop", [["Brand", ["ASUS", "Lenovo", "HP", "Dell", "Acer", "MSI"]], ["Type", ["Gaming Laptop", "Business", "Ultrabook", "2-in-1"]], ["Budget", ["Under ৳50K", "৳50K–80K", "৳80K–1.2L", "Above ৳1.2L"]], ["Accessories", ["Laptop Bag", "Cooling Pad", "Adapter"]]]],
  ["PC Components", [["Core", ["Processor", "Motherboard", "Desktop RAM", "Graphics Card", "Power Supply", "Casing"]], ["Storage", ["NVMe SSD", "SATA SSD", "Internal HDD", "External SSD"]], ["Cooling", ["CPU Air Cooler", "AIO Liquid Cooler", "Casing Fan", "Thermal Paste"]], ["Top Brands", ["AMD", "Intel", "ASUS", "MSI", "Gigabyte"]]]],
  ["Desktop", [["Brand PC", ["HP", "Dell", "Lenovo", "Acer"]], ["Custom PC", ["Budget PC", "Gaming PC", "Workstation"]], ["Compact", ["Mini PC", "All-in-One"]], ["Server", ["Tower Server", "Rack Server"]]]],
  ["Monitor", [["Size", ['22"', '24"', '27"', '32"+']], ["Type", ["Gaming 144Hz+", "4K UHD", "Ultrawide", "IPS"]], ["Brand", ["ASUS", "LG", "Samsung", "Dell"]], ["Accessories", ["Monitor Arm", "Cable"]]]],
  ["UPS"], ["Accessories"], ["Gaming Gear"], ["Network"], ["Gadget"], ["Office Equipment"], ["Camera"], ["Tablet"], ["Software"],
];

/* hero banners (stand-ins for real 1320×440 banner images) */
export const BANNERS = [
  ["#1a0305", "#5c0a0e", "#E3121B", "RYZEN 7000", "BUILT FOR THE FUTURE", "DDR5 · PCIe 5.0 READY", "R7"],
  ["#07051a", "#2e1065", "#A855F7", "GEFORCE RTX 50", "PLAY IN MOTION", "0% EMI · 29 BANKS", "RTX"],
  ["#02121a", "#0c4a6e", "#38BDF8", "CUSTOM PC", "BUILD IT YOUR WAY", "FREE ASSEMBLY & TESTING", "PC"],
  ["#1a1003", "#78350f", "#FFB020", "MEGA SALE", "UP TO 30% OFF", "LIMITED TIME · IN STOCK", "%"],
  ["#031a0d", "#14532d", "#22C55E", "GAMING GEAR", "LEVEL UP YOUR SETUP", "KEYBOARDS · MICE · HEADSETS", "G"],
];

/* promotions: [line1, line2, sub, from, to, icon, seconds left (0 = ongoing)] */
export const PROMOS: [string, string, string, string, string, IconKey, number][] = [
  ["SSD", "DEALS", "Up to 25% off NVMe", "#1e1b4b", "#6d28d9", "ssd", 2 * 86400 + 5 * 3600],
  ["GAMING", "HEADSETS", "HyperX · Logitech · Fantech", "#042f2e", "#0f766e", "head", 14 * 3600],
  ["MECHANICAL", "KEYBOARDS", "From ৳1,800", "#1c0a02", "#c2410c", "kb", 5 * 86400],
  ["GRAPHICS", "CARD FEST", "RTX 5060 from ৳45,000", "#1a0305", "#b91c1c", "gpu", 0],
  ["MONITOR", "WEEK", "180Hz gaming monitors", "#020617", "#1d4ed8", "mon", 3 * 86400 + 9 * 3600],
];

export const CATS: [IconKey, string, number][] = [
  ["lap", "Laptop", 210], ["desk", "Desktop PC", 96], ["cpu", "Processor", 86], ["gpu", "Graphics Card", 97],
  ["mb", "Motherboard", 124], ["ram", "RAM", 142], ["ssd", "SSD", 118], ["mon", "Monitor", 165],
  ["psu", "Power Supply", 64], ["case", "Casing", 151], ["ups", "UPS", 48], ["kb", "Keyboard & Mouse", 286],
];

export const COMBOS: [string, [IconKey, string][], string[], number, number][] = [
  ["AMD Ryzen 5 Gaming Combo", [["cpu", "#E3121B"], ["mb", "#111827"], ["ram", "#7C3AED"]], ["AMD Ryzen 5 9600X Processor", "ASUS TUF Gaming B650-Plus WiFi", "Team T-Force Delta 32GB DDR5"], 56800, 65300],
  ["Intel Core i5 Office Combo", [["cpu", "#1D4ED8"], ["mb", "#111827"], ["ssd", "#0EA5E9"]], ["Intel Core i5-14400F Processor", "MSI PRO B760M-A WiFi", "Kingston NV3 1TB NVMe SSD"], 42300, 48500],
  ["Gamer's Peripheral Combo", [["mon", "#111827"], ["kb", "#16A34A"], ["head", "#E3121B"]], ["ASUS TUF VG249Q3A 180Hz Monitor", "Razer Huntsman Mini Keyboard", "HyperX Cloud III Headset"], 38900, 44400],
];

export const BUILDS: [string, string[], number, number, string, string, string][] = [
  ["Ultra Gaming PC — Ryzen 5 9600X + RTX 5060", ["AMD Ryzen 5 9600X", "RTX 5060 8GB", "16GB DDR5-6000", "1TB NVMe Gen4"], 152000, 167000, "#E3121B", "#7C3AED", "Best seller"],
  ["Ultra Gaming PC — Core i5-14400F + RTX 5060", ["Intel Core i5-14400F", "RTX 5060 8GB", "16GB DDR5-6000", "1TB NVMe Gen4"], 148500, 163000, "#1D4ED8", "#38BDF8", ""],
  ["Ultra Pro PC — Ryzen 7 7800X3D + RTX 5060 Ti", ["AMD Ryzen 7 7800X3D", "RTX 5060 Ti 16GB", "32GB DDR5-6000", "1TB NVMe Gen4"], 228000, 248000, "#E3121B", "#FFB020", "Top pick"],
  ["Ultra Pro PC — Core Ultra 5 250K + RTX 5060 Ti", ["Intel Core Ultra 5 250K", "RTX 5060 Ti 16GB", "32GB DDR5-6000", "2TB NVMe Gen4"], 209000, 229000, "#22C55E", "#38BDF8", ""],
  ["Ultra Budget PC — Ryzen 5 5600G", ["AMD Ryzen 5 5600G", "Radeon Vega Graphics", "16GB DDR4-3200", "512GB NVMe"], 48500, 54000, "#A855F7", "#E3121B", "Budget"],
  ["Ultra Creator PC — Ryzen 9 9900X + RTX 5070", ["AMD Ryzen 9 9900X", "RTX 5070 12GB", "64GB DDR5-6000", "2TB NVMe Gen4"], 315000, 338000, "#FFB020", "#E3121B", ""],
];

export const BRANDS = ["AMD", "intel", "ASUS", "msi", "GIGABYTE", "CORSAIR", "Kingston", "ADATA", "Samsung", "Logitech", "Antec", "ASRock", "Dell", "HP", "Lenovo", "AOC"];

export type Story = [string, string, string, string, string];
export const STORIES: Story[] = [
  ["Rakib H.", "RTX 5060 build", "#7f1d1d", "#E3121B", "R"], ["Nusrat J.", "New ASUS laptop", "#1e3a8a", "#38BDF8", "N"],
  ["Tanvir A.", "Office setup", "#14532d", "#22C55E", "T"], ["Sajid K.", "Ryzen 7 upgrade", "#4c1d95", "#A855F7", "S"],
  ["Mim & Arif", "Couple gaming PC", "#78350f", "#FFB020", "M"], ["Esports Club", "Team setup", "#831843", "#EC4899", "E"],
  ["Fahim R.", "Streaming kit", "#134e4a", "#2DD4BF", "F"], ["Anika T.", "Creator PC", "#1e293b", "#94A3B8", "A"],
];

export const FAQ: [string, string][] = [
  ["What is the delivery time?", "Inside Dhaka within 24 hours. Outside Dhaka 2–3 working days by courier."],
  ["Are all products original?", "Yes. Every product is 100% genuine, brand new and comes with official warranty."],
  ["Do you offer cash on delivery?", "Cash on delivery is available inside Dhaka. Outside Dhaka, a partial advance payment is required."],
  ["Do you offer EMI?", "Yes, 0% EMI on credit cards of 29 banks for eligible orders."],
  ["Can I build a custom PC?", "Yes. Use our PC Builder to choose compatible parts — we assemble and test it for free."],
  ["How do I claim warranty?", "Bring the product with invoice to our RMA center (Suite 1413, Multiplan Center) or call 01898-883486."],
];
