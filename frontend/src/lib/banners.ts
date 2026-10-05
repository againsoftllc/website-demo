export type Banner = { src: string; alt: string; w: number; h: number; href?: string };

/** promo banner per category slug — drop a ~1456×180 image in /public/banners and add it here */
const BANNERS: Record<string, Banner> = {
  "graphics-card": {
    src: "/banners/graphics-card.webp",
    alt: "Ultimate upgrade, powers unleashed — get CONTROL Resonant with select GeForce RTX 50 Series",
    w: 1456,
    h: 180,
  },
};

/** shown for categories (and All Products) that don't have their own banner yet; null hides it */
const FALLBACK: Banner | null = BANNERS["graphics-card"];

export const bannerFor = (cat?: string) => (cat && BANNERS[cat]) || FALLBACK;
