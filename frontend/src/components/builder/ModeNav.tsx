import Link from "next/link";

/** "PC Builder | Wizard" switch shown above both tools. */
export default function ModeNav({ active }: { active: "builder" | "wizard" }) {
  return (
    <div className="wrap pcb-mode">
      <div>
        <span className="eyebrow">Build your own PC</span>
        <h1>{active === "builder" ? "PC Builder" : "PC Build Wizard"}</h1>
      </div>
      <nav aria-label="Builder mode">
        <Link href="/pc-builder" className={active === "builder" ? "on" : ""}>PC Builder</Link>
        <Link href="/pc-builder/wizard" className={active === "wizard" ? "on" : ""}>
          <svg viewBox="0 0 24 24"><path d="m15 4 5 5L9 20H4v-5zM18 2l4 4" /></svg>Wizard
        </Link>
      </nav>
    </div>
  );
}
