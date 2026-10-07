import Link from "next/link";
import { tk } from "@/lib/data";
import { PRODUCTS, catBySlug, productHref } from "@/lib/products";

/* today in Dhaka, e.g. ["07-10-2026", "2026"] — rendered on the server so it can't differ from the browser's clock */
function today() {
  const d = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date()).replaceAll("/", "-");
  return [d, d.slice(-4)];
}

/** "Latest {category} price list in BD" block under a category's products — every product, newest first like the grid. */
export default function PriceList({ slug }: { slug: string }) {
  const cat = catBySlug(slug);
  const items = PRODUCTS.filter((p) => p.cat === slug).sort((a, b) => b.id - a.id);
  if (!cat || !items.length) return null;
  const [date, year] = today();

  return (
    <section className="price-list" aria-labelledby="pl-h">
      <span className="eyebrow">{cat.name}</span>
      <h2 id="pl-h">What is the latest {cat.name} price list in BD {year}?</h2>
      <p>
        Check {cat.name} price updated on {date} in Bangladesh. Find the lowest prices in Bangladesh with product specifications,
        key features, images, ratings and more. Latest {cat.name} prices are mentioned here for easy price comparison.
      </p>
      <div className="pl-table">
        <table>
          <thead><tr><th scope="col">{cat.name} list</th><th scope="col">Price in BD</th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}><td><Link href={productHref(p)}>{p.name}</Link></td><td>{tk(p.price)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
