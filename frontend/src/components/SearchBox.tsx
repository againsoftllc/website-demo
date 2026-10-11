"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { tk } from "@/lib/data";
import { callForPrice, catOf, productHref, type Product } from "@/lib/products";
import { listProducts } from "@/lib/shop/api";
import { remember } from "@/lib/shop/registry";
import ProductArt from "./shop/ProductArt";
import { track } from "@/lib/tracking";
import { aiEnabled, aiHref, aiSearch, looksLikeQuestion } from "@/lib/aiSearch";

const LIMIT = 8;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Live suggestions from the catalogue API (name / SKU match), asked once typing pauses. */
function useSuggest(q: string) {
  const [res, setRes] = useState<{ hits: Product[]; total: number }>({ hits: [], total: 0 });
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const term = words.join(" ");
  useEffect(() => {
    if (!term) return;
    const ctl = new AbortController();
    const t = setTimeout(() => {
      listProducts({ search: term, perPage: LIMIT }, ctl)
        .then(({ items, total }) => { remember(...items); setRes({ hits: items, total }); })
        .catch(() => {});
    }, 220);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [term]);
  return { words, hits: term ? res.hits : [], total: term ? res.total : 0 };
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
  // AI search (AgainERP + OpenAI): on when the ERP has a key; busy while a question is being read
  const [ai, setAi] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { void aiEnabled().then(setAi); }, []);
  const { words, hits, total } = useSuggest(q);
  const show = open && words.length > 0;
  const allHref = `/all?q=${encodeURIComponent(q.trim())}`;

  // close on a click/tap outside the search box
  useEffect(() => {
    if (!show) return;
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [show]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setOpen(false);
    const term = q.trim();
    if (term) track("Search", { search: term });
    if (show && hits[act]) return router.push(productHref(hits[act]));
    if (!term) return router.push("/all");
    // a question (not a product name) goes through AI search; anything that fails falls back to the plain search
    if (ai && looksLikeQuestion(term)) {
      setBusy(true);
      const r = await aiSearch(term);
      setBusy(false);
      if (r) return router.push(aiHref(r));
    }
    router.push(allHref);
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
        placeholder={ai ? "Search or ask — e.g. gaming laptop under 1 lakh" : "Search products, brands, models…"}
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setAct(-1); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
      />
      {ai && <span className="ai-tag" title="AI search: ask in Bangla or English">AI</span>}
      <button aria-label="Search" aria-busy={busy} disabled={busy}>{busy ? <span className="spin" /> : <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>}</button>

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
                      <span className="sg-txt"><b>{mark(p.name, words)}</b><small>{catOf(p).name}{p.spec && ` · ${p.spec}`}</small></span>
                      <span className="sg-price">{callForPrice(p) ? <b>Call for price</b> : <><b>{tk(p.price)}</b>{p.old && <s>{tk(p.old)}</s>}</>}</span>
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
