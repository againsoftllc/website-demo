/* The header menu from the AgainERP admin (Website → Menus → Header, slot "header.primary").

   Admin tree:   top item → sub items → their children → (one more level)
   Shop menu:    top item → one group of its sub items (flowing over the mega menu's columns),
                 each sub item's children in its flyout, and a 4th level indented inside that flyout. */

import type { MenuItem, MenuLink } from "../menu";
import { getMenu, type ApiMenuItem } from "./api";

const link = (n: ApiMenuItem): MenuLink => ({
  label: n.label,
  href: n.href || "#",
  ...(n.children?.length ? { children: n.children.map(link) } : {}),
});

export function menuFromApi(items: ApiMenuItem[]): MenuItem[] {
  return items.map((top) => ({
    label: top.label,
    href: top.href || "#",
    enabled: true,
    columns: top.children?.length ? [{ title: top.label, href: top.href, links: top.children.map(link) }] : [],
  }));
}

/** the admin's header menu, or null (the header then keeps the built-in menu) */
export async function headerMenu(): Promise<MenuItem[] | null> {
  const items = await getMenu("header.primary");
  return items ? menuFromApi(items) : null;
}
