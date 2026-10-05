"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Mobile bottom bar. Deal Zone is the raised icon in the middle. */
export default function BottomNav() {
  const path = usePathname();
  const on = (prefix: string) => (path.startsWith(prefix) ? "on" : undefined);

  return (
    <nav className="bnav" aria-label="Mobile">
      <Link href="/bundles" className={on("/bundles")}>
        <svg viewBox="0 0 24 24"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></svg>Bundle
      </Link>
      <Link href="/#custom-pc">
        <svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 6h4M10 9.5h4" /><circle cx="12" cy="16" r="2.5" /></svg>Custom PC
      </Link>
      <Link href="/#deals" className="bn-deal">
        <span className="bn-deal-ic" aria-hidden><svg viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9z" /></svg></span>Deal Zone
      </Link>
      <Link href="/pc-builder" className={on("/pc-builder")}>
        <svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></svg>PC Builder
      </Link>
      <Link href="/login" className={on("/login") ?? on("/register")}>
        <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>Account
      </Link>
    </nav>
  );
}
