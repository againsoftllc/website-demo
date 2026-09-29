import type { Metadata } from "next";
import BrandsView from "@/components/brands/BrandsView";

export const metadata: Metadata = {
  title: "All Brands A–Z — Ultra Technology",
  description: "Shop genuine products from AMD, Intel, ASUS, MSI, GIGABYTE, Corsair, Logitech and 40+ more authorized brands in Bangladesh.",
};

export default function BrandsPage() {
  return <BrandsView />;
}
