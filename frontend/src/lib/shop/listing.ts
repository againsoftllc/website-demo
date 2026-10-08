/* A listing page's URL query (category, search, brand pages) ⇄ the API filters it stands for.
   Shared by the server pages (first render) and CategoryView (filter changes in the browser). */

import type { Product } from "../products";
import type { Facets, ListQuery } from "./api";

/** "default": what a shopper can buy first — in stock, then call for price, then pre-order / coming soon,
    then out of stock (newest first inside each); the API's "availability" sort */
export const SORTS = [
  ["default", "Default"],
  ["newest", "Newest"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
] as const;
export type Sort = (typeof SORTS)[number][0];
export const API_SORT: Record<Sort, ListQuery["sort"]> = { default: "availability", newest: "newest", "price-asc": "price_asc", "price-desc": "price_desc" };
export const PER_PAGE = [12, 24, 48];

/** URL query of a listing: brand = brand slugs, spec = "code:value" pairs, stock=in = in stock only */
export type Query = Partial<Record<"q" | "brand" | "spec" | "stock" | "min" | "max" | "sort" | "per" | "page", string>>;

/** the category a listing shows (from the API); intro = its meta description */
export type ShopCategory = { slug: string; name: string; intro?: string | null };

export type Listing = { items: Product[]; total: number; facets: Facets | null };

export const list = (v?: string) => (v ? v.split(",").filter(Boolean) : []);
export const num = (v?: string) => (v && !isNaN(+v) ? v : "");

/** "socket:AM5,socket:LGA1700" ⇄ { socket: ["AM5", "LGA1700"] } */
export function parseSpec(v?: string) {
  const out: Record<string, string[]> = {};
  for (const pair of list(v)) {
    const at = pair.indexOf(":");
    if (at > 0) (out[pair.slice(0, at)] ??= []).push(pair.slice(at + 1));
  }
  return out;
}
export const specParam = (attrs: Record<string, string[]>) => Object.entries(attrs).flatMap(([k, vs]) => vs.map((v) => `${k}:${v}`)).join(",");

/** the API filters a listing's URL query stands for */
export function listQuery(slug: string, query: Query, brand?: string): ListQuery {
  const sort = SORTS.some((s) => s[0] === query.sort) ? (query.sort as Sort) : "default";
  return {
    category: slug === "all" ? undefined : slug,
    brand,
    brands: brand ? undefined : list(query.brand),
    search: (query.q ?? "").trim() || undefined,
    attrs: parseSpec(query.spec),
    priceMin: +num(query.min) || undefined,
    priceMax: +num(query.max) || undefined,
    inStock: query.stock === "in" || undefined,
    sort: API_SORT[sort],
    page: Math.max(1, +(query.page ?? 1) || 1),
    perPage: PER_PAGE.includes(+(query.per ?? 0)) ? +query.per! : 12,
  };
}

/** read a page's searchParams into a listing Query */
export function readQuery(sp: Record<string, string | string[] | undefined>, keys: readonly (keyof Query)[]): Query {
  const query: Query = {};
  for (const k of keys) {
    const v = sp[k];
    if (typeof v === "string") query[k] = v;
  }
  return query;
}
