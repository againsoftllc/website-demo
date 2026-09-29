"use client";

import { OPEN_MENU_EVENT } from "@/lib/nav";

/** Bottom-bar "Category" button: opens the header's mobile menu. */
export default function MenuButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}>
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>Category
    </button>
  );
}
