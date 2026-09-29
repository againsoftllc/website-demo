import type { Metadata } from "next";
import BundlesView from "@/components/bundles/BundlesView";

export const metadata: Metadata = {
  title: "Combo Deals & PC Bundles — Ultra Technology",
  description: "Save more with compatibility-checked CPU, motherboard, RAM and peripheral bundles. Official warranty and 0% EMI.",
};

export default function BundlesPage() {
  return <BundlesView />;
}
