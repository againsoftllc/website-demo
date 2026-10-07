"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { productById, type Product } from "@/lib/products";

const KEY = "ultratech-wishlist";

type Wishlist = {
  ids: number[];
  /** saved products, newest first */
  products: Product[];
  has: (id: number) => boolean;
  toggle: (id: number) => void;
  remove: (id: number) => void;
  ready: boolean;
};

const Ctx = createContext<Wishlist | null>(null);

const read = (): number[] => {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? "[]") as number[]).filter((id) => productById.has(id));
  } catch {
    return [];
  }
};

/** Products saved with the ♡ on cards and product pages, listed under Account → Wishlist.
    Kept in this browser and followed across its open tabs. */
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setIds(read());
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    // saved or removed in another tab → show it here too (only fires when the stored value actually changes)
    const sync = (e: StorageEvent) => { if (e.key === KEY) setIds(read()); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch {}
  }, [ids, ready]);

  const toggle = useCallback((id: number) => setIds((c) => (c.includes(id) ? c.filter((x) => x !== id) : [id, ...c])), []);
  const remove = useCallback((id: number) => setIds((c) => c.filter((x) => x !== id)), []);

  const value = useMemo<Wishlist>(() => ({
    ids, products: ids.map((id) => productById.get(id)!), has: (id) => ids.includes(id), toggle, remove, ready,
  }), [ids, toggle, remove, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWishlist() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return c;
}
