import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Shopping Cart — Ultra Technology" };

export default function CartPage() {
  return <CartView />;
}
