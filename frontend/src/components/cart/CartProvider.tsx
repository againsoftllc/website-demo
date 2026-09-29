"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { productById, type Product } from "@/lib/products";

type Line = { id: number; qty: number };
export type CartLine = { product: Product; qty: number };

type Cart = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  has: (id: number) => boolean;
  ready: boolean;
  drawer: boolean;
  setDrawer: (open: boolean) => void;
};

const KEY = "ultratech-cart";
const Ctx = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Line[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [drawer, setDrawer] = useState(false);

  // load after mount so server and first client render match (empty cart)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setItems((JSON.parse(raw) as Line[]).filter((l) => productById.has(l.id)));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items, loaded]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const add = useCallback((id: number, qty = 1) => {
    setItems((cur) => {
      const hit = cur.find((l) => l.id === id);
      return hit ? cur.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...cur, { id, qty }];
    });
  }, []);
  const setQty = useCallback((id: number, qty: number) => {
    setItems((cur) => (qty < 1 ? cur.filter((l) => l.id !== id) : cur.map((l) => (l.id === id ? { ...l, qty } : l))));
  }, []);
  const remove = useCallback((id: number) => setItems((cur) => cur.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Cart>(() => {
    const lines = items.map((l) => ({ product: productById.get(l.id)!, qty: l.qty }));
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: lines.reduce((s, l) => s + l.qty * l.product.price, 0),
      add, setQty, remove, clear,
      has: (id) => items.some((l) => l.id === id),
      ready: loaded,
      drawer, setDrawer,
    };
  }, [items, loaded, drawer, add, setQty, remove, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
