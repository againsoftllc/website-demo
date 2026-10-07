"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { lockScroll } from "@/lib/scrollLock";

export type Mode = "login" | "register";
export type User = { name: string; email: string; /** profile photo as a small data URL */ avatar?: string };

type Auth = {
  user: User | null;
  /** true once the saved session has been read, so pages can tell "signed out" from "not loaded yet" */
  ready: boolean;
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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setReady(true);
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

  const value = useMemo(() => ({ user, ready, signIn, signOut, modal, openModal: setModal }), [user, ready, signIn, signOut, modal]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside <AuthProvider>");
  return c;
}
