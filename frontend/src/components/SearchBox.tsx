"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { tk } from "@/lib/data";
import { PRODUCTS, catBySlug, productHref, type Product } from "@/lib/products";
import ProductArt from "./shop/ProductArt";

const LIMIT = 8;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const startsWord = (s: string, w: string) => s.startsWith(w) || s.includes(" " + w) || s.includes("-" + w);

/** Same matching as the results page (every word in name/brand/spec), ranked so the closest names come first. */
function suggest(q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return { words, hits: [] as Product[], total: 0 };
  const phrase = words.join(" ");
  const rank = (p: Product) => {
    const n = p.name.toLowerCase();
    return n.startsWith(phrase) ? 0 : words.every((w) => startsWord(n, w)) ? 1 : words.every((w) => n.includes(w)) ? 2 : 3;
  };
  const all = PRODUCTS.filter((p) => {
    const s = `${p.name} ${p.brand} ${p.spec}`.toLowerCase();
    return words.every((w) => s.includes(w));
  });
  const hits = all
    .map((p) => [rank(p), p] as const)
    .sort(([ra, a], [rb, b]) => ra - rb || +(a.stock === "Out of stock") - +(b.stock === "Out of stock") || a.name.localeCompare(b.name))
    .slice(0, LIMIT)
    .map(([, p]) => p);
  return { words, hits, total: all.length };
}

/** wraps every typed word found in `text` in <mark> */
function mark(text: string, words: string[]): ReactNode {
  const re = new RegExp(`(${[...words].sort((a, b) => b.length - a.length).map(esc).join("|")})`, "gi");
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export default function SearchBox() {
  const router = useRouter();
  const id = useId();
  const box = useRef<HTMLFormElement>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(-1);
  const { words, hits, total } = useMemo(() => suggest(q), [q]);
  const show = open && words.length > 0;
  const allHref = `/category/all?q=${encodeURIComponent(q.trim())}`;

  // close on a click/tap outside the search box
  useEffect(() => {
    if (!show) return;
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [show]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOpen(false);
    router.push(show && hits[act] ? productHref(hits[act]) : q.trim() ? allHref : "/category/all");
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") return setOpen(false);
    if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || !hits.length) return;
    e.preventDefault();
    if (!show) return setOpen(true);
    // -1 is the input itself; wrap around past either end
    const j = act + (e.key === "ArrowDown" ? 1 : -1);
    const next = j >= hits.length ? -1 : j < -1 ? hits.length - 1 : j;
    setAct(next);
    document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  return (
    <form ref={box} className="search" role="search" onSubmit={submit}>
      <input
        role="combobox"
        aria-label="Search"
        aria-autocomplete="list"
        aria-expanded={show}
        aria-controls={show ? `${id}-list` : undefined}
        aria-activedescendant={show && act >= 0 ? `${id}-${act}` : undefined}
        autoComplete="off"
        placeholder="Search products, brands, models…"
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setAct(-1); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
      />
      <button aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></button>

      {show && (
        <div className="sugg">
          {hits.length ? (
            <>
              <span className="sg-h eyebrow">Products</span>
              <ul role="listbox" id={`${id}-list`} aria-label="Product suggestions">
                {hits.map((p, i) => (
                  <li key={p.id} id={`${id}-${i}`} role="option" aria-selected={i === act}>
                    <Link href={productHref(p)} tabIndex={-1} className={i === act ? "on" : ""} onClick={() => setOpen(false)} onMouseEnter={() => setAct(i)}>
                      <span className="sg-img"><ProductArt p={p} /></span>
                      <span className="sg-txt"><b>{mark(p.name, words)}</b><small>{catBySlug(p.cat)?.name} · {p.spec}</small></span>
                      <span className="sg-price"><b>{tk(p.price)}</b>{p.old && <s>{tk(p.old)}</s>}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={allHref} className="sg-all" onClick={() => setOpen(false)}>
                {total > hits.length ? `See all ${total} results` : "Show results page"} for “{q.trim()}” →
              </Link>
            </>
          ) : (
            <p className="sg-none">No products match “{q.trim()}”. Try a brand or model name.</p>
          )}
        </div>
      )}
    </form>
  );
}
