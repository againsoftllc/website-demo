"use client";

import { useEffect, useState } from "react";
import { getSingleton, type Singleton } from "./admin/api";
import { MENU } from "./data";
import { megaHref, topHref } from "./nav";

/* Header category bar + mobile menu. Edited in Admin → Settings → Header Menu. */

export type MenuLink = { label: string; href: string };
/** one column of a top item's dropdown (mega menu) */
export type MenuColumn = { title: string; links: MenuLink[] };
/** top-level item; no columns = plain link, no dropdown */
export type MenuItem = { label: string; href: string; enabled: boolean; columns: MenuColumn[] };

/** The menu the store ships with — also what the admin's "Reset to default" restores. */
export const DEFAULT_MENU: MenuItem[] = MENU.map(([label, cols]) => ({
  label,
  href: topHref(label),
  enabled: true,
  columns: (cols ?? []).map(([title, links]) => ({ title, links: links.map((x) => ({ label: x, href: megaHref(label, title, x) })) })),
}));

export const MENU_SETTINGS: Singleton<MenuItem[]> = { name: "menu", path: "/settings/menu", seed: () => structuredClone(DEFAULT_MENU) };

/** Visible menu items — the default menu until the saved one has loaded. */
export function useMenu() {
  const [menu, setMenu] = useState(DEFAULT_MENU);
  useEffect(() => {
    let live = true;
    getSingleton(MENU_SETTINGS).then((r) => live && Array.isArray(r.value) && setMenu(r.value), () => {});
    return () => { live = false; };
  }, []);
  return menu.filter((m) => m.enabled);
}
