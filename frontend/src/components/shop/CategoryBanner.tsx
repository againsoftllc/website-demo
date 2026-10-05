import Image from "next/image";
import Link from "next/link";
import { bannerFor } from "@/lib/banners";

/** a category's promo banner; links to the banner's own `href`, else to `href` when given */
export default function CategoryBanner({ cat, href, eager }: { cat?: string; href?: string; eager?: boolean }) {
  const b = bannerFor(cat);
  if (!b) return null;
  const img = <Image src={b.src} alt={b.alt} width={b.w} height={b.h} sizes="(max-width: 1320px) 100vw, 1000px" loading={eager ? "eager" : "lazy"} />;
  const to = b.href ?? href;
  return to ? <Link href={to} className="cat-banner">{img}</Link> : <div className="cat-banner">{img}</div>;
}
