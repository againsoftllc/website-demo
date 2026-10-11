import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import BundleCreator from "@/components/bundles/BundleCreator";
import { CUSTOM_MIN, parseCustomIds, parseGiftIds, planFor } from "@/lib/bundles";

export const metadata: Metadata = seo({
  alternates: { canonical: "/bundles/create" },
  title: "Create Your Own Bundle",
  description: "Build a 2, 3 or 4 product bundle, save up to 8% and choose free gifts. Add it to cart or share it with anyone.",
});

export default async function CreateBundlePage({ searchParams }: PageProps<"/bundles/create">) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const asked = Number(one(sp.size));
  const ids = parseCustomIds(one(sp.items));
  // a shared bundle opens on its own size; otherwise the requested tab, or the smallest
  const size = planFor(asked) ? Math.max(asked, ids.length) : Math.max(ids.length, CUSTOM_MIN);
  return <BundleCreator key={`${size}:${ids.join(",")}`} initialIds={ids} initialSize={size} initialGifts={parseGiftIds(one(sp.gifts))} initialName={(one(sp.name) ?? "").slice(0, 40)} shared={!!one(sp.items)} />;
}
