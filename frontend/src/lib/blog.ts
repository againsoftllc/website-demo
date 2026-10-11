import type { IconKey } from "./data";

export type Block = { h: string } | { p: string } | { ul: string[] } | { tip: string };
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** the post's category (AgainERP blog category name) */
  tag: string;
  categorySlug?: string;
  date: string;
  updated?: string;
  /** reading time; unknown on list items (they come without the text) */
  mins?: number;
  author: string;
  icon: IconKey;
  color: string;
  /** featured photo in /public; the generated cover is used when empty */
  cover?: string;
  /** shop categories to suggest under the article */
  shop: string[];
  body: Block[];
  /** the article as HTML (posts from AgainERP; `body` is empty then) */
  html?: string;
  /** catalogue products the post features */
  productIds?: string[];
  seoTitle?: string;
  seoDescription?: string;
};

/* Sample articles — replace with real posts. */
export const POSTS: Post[] = [
  {
    slug: "build-a-gaming-pc-in-bangladesh-2026",
    title: "How to Build a Gaming PC in Bangladesh: The 2026 Guide",
    excerpt: "Pick parts that work together, split your budget sensibly and avoid the mistakes first-time builders make.",
    tag: "Guides", date: "2026-09-22", mins: 8, author: "Ultra Tech Team", icon: "cpu", color: "#E3121B",
    cover: "/blog/build-a-gaming-pc-in-bangladesh-2026.jpg", // photo: SDL Sanjaya / Unsplash
    shop: ["processor", "graphics-card", "motherboard"],
    body: [
      { p: "Building your own PC gets you more performance for the money than a prebuilt, and you choose exactly what goes inside. Here's how to plan a build that works the first time." },
      { h: "1. Set your budget and split it" },
      { p: "For a gaming PC, the graphics card has the biggest effect on frame rates. A good starting split is:" },
      { ul: ["Graphics card: 35–45% of the budget", "Processor: 15–20%", "Motherboard: 10–12%", "Memory and storage: 12–15%", "Power supply, case and cooling: the rest"] },
      { h: "2. Match the CPU and motherboard" },
      { p: "The processor and motherboard must share a socket. AMD Ryzen 7000/9000 use AM5, Ryzen 5000 uses AM4, Intel 12th–14th Gen use LGA1700 and Core Ultra (Series 2) uses LGA1851. The board also decides whether you use DDR4 or DDR5 memory." },
      { tip: "Our PC Builder checks socket, memory type, case size and power supply automatically — incompatible parts are hidden for you." },
      { h: "3. Don't cheap out on the power supply" },
      { p: "Pick a PSU with about 40% headroom over your system's estimated draw, from a reputable brand, ideally 80 PLUS Bronze or better. A weak PSU is the most common cause of random shutdowns." },
      { h: "4. Plan for load-shedding" },
      { p: "A line-interactive UPS protects your parts from sudden power cuts and voltage swings. For a mid-range gaming PC, 1100–1200VA is a sensible minimum." },
      { h: "5. Assemble — or let us do it" },
      { p: "If you'd rather not build it yourself, tick \"Build it for me!\" in the PC Builder. Our technicians assemble, cable-manage and stress-test the PC before delivery." },
    ],
  },
  {
    slug: "ddr4-vs-ddr5-which-ram-to-buy",
    title: "DDR4 vs DDR5: Which RAM Should You Buy?",
    excerpt: "DDR5 is faster, but DDR4 is cheaper. Here's when each makes sense — and why your motherboard decides for you.",
    tag: "Buying Advice", date: "2026-09-15", mins: 5, author: "Ultra Tech Team", icon: "ram", color: "#7C3AED",
    cover: "/blog/ddr4-vs-ddr5-which-ram-to-buy.jpg", // photo: Liam Briese / Unsplash
    shop: ["ram", "motherboard"],
    body: [
      { p: "The two memory types aren't interchangeable: a motherboard supports either DDR4 or DDR5, never both. So the first question is which platform you're buying." },
      { h: "When DDR5 is the right choice" },
      { ul: ["You're buying an AM5 (Ryzen 7000/9000) or LGA1851 (Core Ultra) system — these are DDR5-only", "You want the longest upgrade path", "You do video editing, 3D or heavy multitasking"] },
      { h: "When DDR4 still makes sense" },
      { ul: ["You're upgrading an existing AM4 or DDR4 LGA1700 system", "Your budget is tight and every taka should go to the graphics card"] },
      { h: "How much memory?" },
      { p: "16GB is fine for office work and light gaming. 32GB (2×16GB) is the sweet spot for modern games and content creation. Always buy two sticks for dual-channel performance." },
      { tip: "For DDR5 on AM5, 6000MHz CL30 kits are the best balance of speed and stability." },
    ],
  },
  {
    slug: "nvme-vs-sata-ssd-difference",
    title: "NVMe vs SATA SSD: What's the Real Difference?",
    excerpt: "NVMe drives can be 10× faster on paper. Does it matter for gaming, Windows and everyday use?",
    tag: "Buying Advice", date: "2026-09-08", mins: 4, author: "Ultra Tech Team", icon: "ssd", color: "#F97316",
    cover: "/blog/nvme-vs-sata-ssd-difference.jpg", // photo: Behnam Norouzi / Unsplash
    shop: ["ssd", "hdd"],
    body: [
      { p: "Both are huge upgrades over a hard disk. The difference is the connection: SATA SSDs top out around 550MB/s, while PCIe 4.0 NVMe drives reach 5,000–7,000MB/s." },
      { h: "Where you'll notice it" },
      { ul: ["Copying large files and video projects", "Game installs and some load screens", "Boot times — slightly"] },
      { h: "Which one to buy" },
      { p: "If your motherboard has an M.2 slot, buy NVMe — prices are now close to SATA. Keep SATA SSDs for older laptops and desktops without M.2." },
      { tip: "Pair a 1TB NVMe boot drive with a large hard disk for photos and backups — fast and affordable." },
    ],
  },
  {
    slug: "choosing-a-ups-for-load-shedding",
    title: "Choosing the Right UPS for Load-Shedding",
    excerpt: "Offline, line-interactive or online? How to size a UPS for your PC and keep working through power cuts.",
    tag: "Guides", date: "2026-08-30", mins: 6, author: "Ultra Tech Team", icon: "ups", color: "#EAB308",
    cover: "/blog/choosing-a-ups-for-load-shedding.jpg", // photo: Ludovic Delot / Unsplash
    shop: ["ups", "power-supply"],
    body: [
      { p: "A UPS gives you time to save your work and shut down safely, and it protects expensive parts from voltage spikes." },
      { h: "The three types" },
      { ul: ["Offline — cheapest, fine for office PCs and routers", "Line-interactive — regulates voltage, the best choice for most home and gaming PCs", "Online — continuous clean power for servers, workstations and sensitive equipment"] },
      { h: "Sizing it" },
      { p: "Add up the wattage of everything you'll plug in (PC plus monitor), then pick a UPS whose watt rating is at least 30% higher. Remember VA is not watts — check the watt figure." },
      { tip: "Replace UPS batteries every 2–3 years; weak batteries are why a UPS suddenly can't hold the load." },
    ],
  },
  {
    slug: "144hz-vs-180hz-vs-240hz-gaming-monitor",
    title: "144Hz vs 180Hz vs 240Hz: Picking a Gaming Monitor",
    excerpt: "Higher refresh rates feel smoother — if your graphics card can keep up. How to choose resolution and refresh together.",
    tag: "Buying Advice", date: "2026-08-21", mins: 5, author: "Ultra Tech Team", icon: "mon", color: "#1D4ED8",
    cover: "/blog/144hz-vs-180hz-vs-240hz-gaming-monitor.jpg", // photo: Joshua Kettle / Unsplash
    shop: ["monitor", "graphics-card"],
    body: [
      { p: "Refresh rate is how many times per second the monitor updates. More updates mean smoother motion — but only if your PC produces enough frames." },
      { h: "Quick recommendations" },
      { ul: ["1080p 180Hz — the value pick for competitive games on mid-range cards", "1440p 165–180Hz — the sweet spot for most gamers", "4K 144Hz+ — for high-end graphics cards and single-player showpieces"] },
      { h: "Panel types" },
      { p: "IPS gives the best colours and viewing angles, VA gives deeper blacks for movies, and OLED gives the fastest response and perfect contrast at a higher price." },
      { tip: "Look for Adaptive Sync (FreeSync / G-Sync Compatible) to remove tearing when frame rates drop." },
    ],
  },
  {
    slug: "how-0-emi-works-at-ultra-technology",
    title: "How 0% EMI Works at Ultra Technology",
    excerpt: "Spread the cost of your laptop or PC over 3 to 36 months with credit cards from 29 banks — no interest.",
    tag: "News", date: "2026-08-12", mins: 3, author: "Ultra Tech Team", icon: "cpu", color: "#22C55E",
    cover: "/blog/how-0-emi-works-at-ultra-technology.jpg", // photo: Nathana Rebouças / Unsplash
    shop: ["laptop", "desktop"],
    body: [
      { p: "With 0% EMI, the price is divided into equal monthly instalments on your credit card, without interest." },
      { h: "How to use it" },
      { ul: ["Add your products to the cart and go to checkout", "Choose \"0% EMI (Credit Card)\" as the payment method", "Pick your bank and tenure — the monthly amount is shown before you confirm"] },
      { h: "Good to know" },
      { p: "EMI is available on eligible orders with credit cards from 29 partner banks. Available tenures depend on your bank. Contact our sales team if you're unsure whether your card qualifies." },
    ],
  },
  {
    slug: "student-laptop-buying-checklist",
    title: "Laptop Buying Checklist for Students",
    excerpt: "Battery life, weight, RAM and storage — the specs that actually matter for classes, assignments and a bit of gaming.",
    tag: "Buying Advice", date: "2026-08-03", mins: 5, author: "Ultra Tech Team", icon: "lap", color: "#38BDF8",
    cover: "/blog/student-laptop-buying-checklist.jpg", // photo: Kelly Sikkema / Unsplash
    shop: ["laptop", "headset"],
    body: [
      { p: "A student laptop should last all day, survive a backpack and stay fast for three or four years." },
      { h: "The checklist" },
      { ul: ["Processor: Intel Core i5 / Ryzen 5 or better", "Memory: 16GB — 8GB feels slow within a year", "Storage: 512GB NVMe SSD minimum", "Screen: 14–15.6\" IPS, Full HD", "Weight: under 1.8kg if you carry it daily", "Battery: look for reviews quoting 6+ hours of real use"] },
      { h: "Gaming on a budget?" },
      { p: "A laptop with an RTX 4050/4060 handles most games at 1080p, but is heavier and has shorter battery life. Decide which matters more to you." },
      { tip: "Buy with official brand warranty — repairs on laptops without it can cost a large part of the price." },
    ],
  },
];

export const postBySlug = new Map(POSTS.map((p) => [p.slug, p]));
export const BLOG_TAGS = ["Guides", "Buying Advice", "News"] as const;
export const fmtDate = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const headingId = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
