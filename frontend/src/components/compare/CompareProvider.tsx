"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { productById, type Product } from "@/lib/products";

export const MAX_COMPARE = 4;
const KEY = "ultratech-compare";

type Compare = {
  ids: number[];
  products: Product[];
  has: (id: number) => boolean;
  /** returns false when the list is already full */
  toggle: (id: number) => boolean;
  add: (id: number) => boolean;
  remove: (id: number) => void;
  replace: (oldId: number, newId: number) => void;
  set: (ids: number[]) => void;
  clear: () => void;
  ready: boolean;
  notice: string;
};

const Ctx = createContext<Compare | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setIds((JSON.parse(raw) as number[]).filter((id) => productById.has(id)).slice(0, MAX_COMPARE));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch {}
  }, [ids, ready]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 2600);
    return () => clearTimeout(t);
  }, [notice]);

  const add = useCallback((id: number) => {
    if (ids.includes(id)) return true;
    if (ids.length >= MAX_COMPARE) { setNotice(`You can compare up to ${MAX_COMPARE} products — remove one first.`); return false; }
    setIds([...ids, id]);
    setNotice(`Added to compare (${ids.length + 1}/${MAX_COMPARE})`);
    return true;
  }, [ids]);
  const remove = useCallback((id: number) => setIds((c) => c.filter((x) => x !== id)), []);
  const toggle = useCallback((id: number) => (ids.includes(id) ? (remove(id), true) : add(id)), [ids, add, remove]);
  const replace = useCallback((oldId: number, newId: number) =>
    setIds((c) => (c.includes(newId) ? c : c.map((x) => (x === oldId ? newId : x)))), []);
  const set = useCallback((next: number[]) => setIds([...new Set(next)].filter((id) => productById.has(id)).slice(0, MAX_COMPARE)), []);
  const clear = useCallback(() => setIds([]), []);

  const value = useMemo<Compare>(() => ({
    ids, products: ids.map((id) => productById.get(id)!), has: (id) => ids.includes(id),
    toggle, add, remove, replace, set, clear, ready, notice,
  }), [ids, toggle, add, remove, replace, set, clear, ready, notice]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCompare must be used inside <CompareProvider>");
  return c;
}
