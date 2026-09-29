import type { Metadata } from "next";
import ModeNav from "@/components/builder/ModeNav";
import Wizard from "@/components/builder/Wizard";

export const metadata: Metadata = {
  title: "PC Build Wizard — Get a PC Built for Your Budget | Ultra Technology",
  description: "Tell us your budget and preferences and we'll generate a compatible, in-stock PC build you can customize.",
};

export default function WizardPage() {
  return (
    <>
      <ModeNav active="wizard" />
      <div className="wrap"><Wizard /></div>
    </>
  );
}
