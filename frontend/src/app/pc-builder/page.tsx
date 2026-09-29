import type { Metadata } from "next";
import ModeNav from "@/components/builder/ModeNav";
import PcBuilder from "@/components/builder/PcBuilder";
import { slotByKey, type SlotKey, type Tab } from "@/lib/builder";

export const metadata: Metadata = {
  title: "PC Builder — Build Your Custom PC | Ultra Technology",
  description: "Pick compatible CPU, motherboard, RAM, graphics card, storage and more. Live compatibility checks, power estimate and free assembly option.",
};

const TABS: Tab[] = ["overview", "components", "extras", "peripherals"];

export default async function PcBuilderPage({ searchParams }: PageProps<"/pc-builder">) {
  const sp = await searchParams;
  const tab = TABS.includes(sp.tab as Tab) ? (sp.tab as Tab) : "overview";
  const slot = typeof sp.slot === "string" && slotByKey.has(sp.slot as SlotKey) ? (sp.slot as SlotKey) : undefined;
  return (
    <>
      <ModeNav active="builder" />
      <PcBuilder initialTab={tab} initialSlot={slot && slotByKey.get(slot)!.tab === tab ? slot : undefined} />
    </>
  );
}
