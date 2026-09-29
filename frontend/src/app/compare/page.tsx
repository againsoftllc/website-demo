import type { Metadata } from "next";
import CompareView from "@/components/compare/CompareView";

export const metadata: Metadata = {
  title: "Product Comparison — Ultra Technology",
  description: "Compare up to 4 products side by side — price, availability and specifications.",
};

export default function ComparePage() {
  return <CompareView />;
}
