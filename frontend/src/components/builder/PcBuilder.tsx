"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ASSEMBLY_FEE, SLOTS, allPicked, checks, decodeBuild, encodeBuild, power, slotByKey, type Build, type SlotKey, type Tab } from "@/lib/builder";
import { tk } from "@/lib/data";
import type { Product } from "@/lib/products";
import { useCart } from "../cart/CartProvider";
import ConfirmDialog from "../ConfirmDialog";
import ProductArt from "../shop/ProductArt";
import Overview from "./Overview";
import Picker from "./Picker";

const KEY = "ultratech-build";
const TABS: [Tab, string][] = [["overview", "Overview"], ["components", "Components"], ["extras", "Extras"], ["peripherals", "Peripherals"]];

export type BuilderApi = {
  build: Build;
  choose: (k: SlotKey, p: Product) => void;
  setQty: (k: SlotKey, id: number, qty: number) => void;
  drop: (k: SlotKey, id: number) => void;
  open: (k: SlotKey) => void;
};

export default function PcBuilder({ initialTab, initialSlot }: { initialTab: Tab; initialSlot?: SlotKey }) {
  const router = useRouter();
  const { add, addService } = useCart();
  const [build, setBuild] = useState<Build>({});
  const [assembly, setAssembly] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState<Tab>(initialTab);
  const [slot, setSlot] = useState<SlotKey>(initialSlot ?? (initialTab === "extras" ? "fans" : initialTab === "peripherals" ? "monitor" : "chassis"));
  const [toast, setToast] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const cancelReset = useCallback(() => setConfirmReset(false), []);

  // restore: a shared ?b= link wins over the build saved in this browser
  useEffect(() => {
    try {
      const shared = new URLSearchParams(window.location.search).get("b");
      const saved = localStorage.getItem(KEY);
      const data = shared ? { build: decodeBuild(shared), assembly: false } : saved ? JSON.parse(saved) : null;
      if (data) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBuild(data.build ?? {});
        setAssembly(!!data.assembly);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify({ build, assembly })); } catch {}
  }, [build, assembly, loaded]);

  // keep tab + slot in the address bar (drops a consumed ?b=)
  useEffect(() => {
    const sp = new URLSearchParams();
    if (tab !== "components") sp.set("tab", tab);
    if (tab !== "overview") sp.set("slot", slot);
    const s = sp.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [tab, slot]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const open = useCallback((k: SlotKey) => {
    setSlot(k);
    setTab(slotByKey.get(k)!.tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const choose = useCallback((k: SlotKey, p: Product) => {
    const s = slotByKey.get(k)!;
    const cur = build[k] ?? [];
    const has = cur.some((x) => x.id === p.id);
    const next: Build = { ...build, [k]: s.multi ? (has ? cur.filter((x) => x.id !== p.id) : [...cur, { id: p.id, qty: 1 }]) : has ? [] : [{ id: p.id, qty: 1 }] };
    setBuild(next);
    // after choosing a single part, jump to the next empty slot on this tab
    if (!s.multi && !has) {
      const after = SLOTS.filter((x) => x.tab === s.tab);
      const nextEmpty = [...after.slice(after.indexOf(s) + 1), ...after.slice(0, after.indexOf(s))].find((x) => !(next[x.key] ?? []).length);
      if (nextEmpty) setTimeout(() => setSlot(nextEmpty.key), 350);
    }
  }, [build]);

  const setQty = useCallback((k: SlotKey, id: number, qty: number) =>
    setBuild((b) => ({ ...b, [k]: (b[k] ?? []).map((x) => (x.id === id ? { ...x, qty } : x)) })), []);
  const drop = useCallback((k: SlotKey, id: number) =>
    setBuild((b) => ({ ...b, [k]: (b[k] ?? []).filter((x) => x.id !== id) })), []);

  const picked = useMemo(() => allPicked(build), [build]);
  const issues = useMemo(() => checks(build), [build]);
  const { draw, recommended } = useMemo(() => power(build), [build]);
  const parts = picked.reduce((s, x) => s + x.product.price * x.qty, 0);
  const was = picked.reduce((s, x) => s + (x.product.old ?? x.product.price) * x.qty, 0);
  const total = parts + (assembly && picked.length ? ASSEMBLY_FEE : 0);
  const save = was - parts;
  const errors = issues.filter((c) => c.level === "error").length;
  const warns = issues.filter((c) => c.level === "warn").length;
  const unavailable = picked.filter((x) => x.product.stock === "Out of stock");

  const share = async () => {
    const url = `${window.location.origin}/pc-builder?b=${encodeBuild(build)}`;
    try { await navigator.clipboard.writeText(url); setToast("Build link copied — share it with anyone"); }
    catch { window.prompt("Copy this link to share your build:", url); }
  };
  const clearBuild = () => {
    setConfirmReset(false);
    setBuild({}); setAssembly(false); setTab("overview"); setToast("Build cleared");
  };
  const reset = () => (picked.length ? setConfirmReset(true) : clearBuild());
  const toCart = () => {
    picked.filter((x) => x.product.stock !== "Out of stock").forEach((x) => add(x.product.id, x.qty));
    if (assembly) addService("assembly");
    router.push("/cart");
  };

  const api: BuilderApi = { build, choose, setQty, drop, open };

  return (
    <div className="wrap pcb-page">
      <div className="pcb-bar">
        <nav className="pcb-tabs" role="tablist" aria-label="Builder sections">
          {TABS.map(([t, label]) => {
            const n = t === "overview" ? picked.length : picked.filter((x) => x.slot.tab === t).length;
            return (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => { setTab(t); if (t !== "overview" && slotByKey.get(slot)!.tab !== t) setSlot(SLOTS.find((s) => s.tab === t)!.key); }}>
                {t === "overview" && <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>}
                {label}{n > 0 && <span>{n}</span>}
              </button>
            );
          })}
        </nav>
        <div className="pcb-actions">
          <span className="watt" title="Estimated peak power draw / recommended PSU">
            <svg viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9z" /></svg>{draw}W <em>· PSU {recommended}W+</em>
          </span>
          <button className="ib" onClick={share} disabled={!picked.length} aria-label="Share build" title="Share build"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg></button>
          <button className="ib" onClick={reset} aria-label="Reset build" title="Reset build"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg></button>
        </div>
      </div>

      {tab === "overview"
        ? <Overview api={api} issues={issues} />
        : (() => {
            const active = slotByKey.get(slot)!.tab === tab ? slot : SLOTS.find((s) => s.tab === tab)!.key;
            return <Picker key={active} api={api} tab={tab} slot={active} setSlot={setSlot} />;
          })()}

      <div className="pcb-total">
        <div className="tt-left">
          <span className="tt-label">Total
            <span className="tip" tabIndex={0}>i<span role="tooltip">Parts {tk(parts)}{assembly && picked.length ? ` + assembly ${tk(ASSEMBLY_FEE)}` : ""}. All prices include VAT.</span></span>
          </span>
          <div>
            {save > 0 && <span className="tt-save">Save {tk(save)} <em>-{Math.round((save / was) * 100)}%</em></span>}
            <b>{tk(total)}</b>
            {save > 0 && <s>Was {tk(was + (assembly && picked.length ? ASSEMBLY_FEE : 0))}</s>}
          </div>
        </div>
        <div className={`tt-status ${!picked.length ? "" : errors ? "bad" : warns ? "warn" : "good"}`}>
          {!picked.length ? "Start by choosing a part" : errors ? `${errors} compatibility issue${errors > 1 ? "s" : ""}` : warns ? `${warns} thing${warns > 1 ? "s" : ""} to check` : "All parts compatible"}
          {unavailable.length > 0 && <small>{unavailable.length} out-of-stock part{unavailable.length > 1 ? "s" : ""} won&apos;t be added</small>}
        </div>
        <label className="switch">
          <input type="checkbox" checked={assembly} onChange={(e) => setAssembly(e.target.checked)} />
          <span className="track" /><span>Build it for me! <em>+{tk(ASSEMBLY_FEE)}</em></span>
        </label>
        <button className="btn btn-red tt-go" disabled={!picked.length} onClick={toCart}>
          Go to Cart <svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6" /></svg>
        </button>
      </div>

      {toast && <div className="pcb-toast" role="status">{toast}</div>}

      <ConfirmDialog
        open={confirmReset}
        tone="danger"
        title="Reset this build?"
        message={<>All <b>{picked.length} part{picked.length > 1 ? "s" : ""}</b> will be removed from your build{assembly ? " and the assembly service turned off" : ""}. This can&apos;t be undone.</>}
        confirmLabel="Yes, reset build"
        cancelLabel="Keep my build"
        onConfirm={clearBuild}
        onCancel={cancelReset}
      >
        <div className="cf-sum">
          <div className="cf-thumbs">
            {picked.slice(0, 6).map((x) => <span key={`${x.slot.key}-${x.product.id}`} title={x.product.name}><ProductArt p={x.product} /></span>)}
            {picked.length > 6 && <span className="more">+{picked.length - 6}</span>}
          </div>
          <div className="cf-total"><small>Build total</small><b>{tk(total)}</b></div>
        </div>
      </ConfirmDialog>
    </div>
  );
}
