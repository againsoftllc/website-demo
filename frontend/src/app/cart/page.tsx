import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = { alternates: { canonical: "/cart" }, title: "Shopping Cart" };

export default function CartPage() {
  return <CartView />;
}
