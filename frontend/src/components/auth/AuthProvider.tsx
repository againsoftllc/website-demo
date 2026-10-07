"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { lockScroll } from "@/lib/scrollLock";

export type Mode = "login" | "register";
export type User = { name: string; email: string };

type Auth = {
  user: User | null;
  signIn: (u: User) => void;
  signOut: () => void;
  modal: Mode | null;
  openModal: (m: Mode | null) => void;
};

// Demo only: there is no backend, the "session" is just remembered in this browser.
const KEY = "ultratech-user";
const Ctx = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [modal, setModal] = useState<Mode | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setUser(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (modal) return lockScroll();
  }, [modal]);

  const signIn = useCallback((u: User) => {
    setUser(u);
    try { localStorage.setItem(KEY, JSON.stringify(u)); } catch {}
  }, []);
  const signOut = useCallback(() => {
    setUser(null);
    try { localStorage.removeItem(KEY); } catch {}
  }, []);

  const value = useMemo(() => ({ user, signIn, signOut, modal, openModal: setModal }), [user, signIn, signOut, modal]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside <AuthProvider>");
  return c;
}
