import { ic } from "@/lib/data";
import { catOf, type Product } from "@/lib/products";

/** Product photo, or a stand-in (category icon on a soft tile, tinted per category) when there is none.
    `eager`: a card in the first row — loaded at once and first (it is the page's largest paint), not lazily. */
export default function ProductArt({ p, eager }: { p: Product; eager?: boolean }) {
  if (p.image) return eager
    // eslint-disable-next-line @next/next/no-img-element
    ? <img className="art photo" src={p.image} alt={p.name} fetchPriority="high" decoding="async" />
    // eslint-disable-next-line @next/next/no-img-element
    : <img className="art photo" src={p.image} alt={p.name} loading="lazy" decoding="async" />;
  const c = catOf(p);
  const gid = `pa${String(p.id).replace(/\W/g, "")}`;
  return (
    <svg className="art" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="50%" cy="55%" r="60%">
          <stop offset="0" stopColor={c.color} stopOpacity=".22" />
          <stop offset="1" stopColor={c.color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${gid})`} />
      <g transform="translate(40 36) scale(5)" stroke={c.color} fill="none" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ic[c.icon] }} />
      <text x="100" y="182" textAnchor="middle" fontWeight="800" fontSize="13" letterSpacing="2" fill="currentColor" opacity=".45">{p.brand.toUpperCase()}</text>
    </svg>
  );
}
