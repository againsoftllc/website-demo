import type { Brand } from "@/lib/brands";

/** Coloured wordmark tile standing in for a real brand logo. */
export default function BrandLogo({ b, size = "md" }: { b: Brand; size?: "md" | "lg" | "xl" }) {
  return (
    <span className={`blogo ${size}`} style={{ background: b.bg, color: b.fg }} aria-hidden>
      {b.mark}
    </span>
  );
}
