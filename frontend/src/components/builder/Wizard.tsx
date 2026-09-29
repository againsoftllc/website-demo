"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { checks, power } from "@/lib/builder";
import { ic, tk } from "@/lib/data";
import { catBySlug } from "@/lib/products";
import { BUDGETS, CPU_SERIES, GPU_SERIES, generate, type CpuPref, type GpuPref, type Prefs, type Result, type SizePref } from "@/lib/wizard";
import ProductArt from "../shop/ProductArt";

const STEPS = [
  ["Choose Budget", '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>'],
  ["Processor (CPU)", ic.cpu],
  ["Graphics Card (GPU)", ic.gpu],
  ["Size", ic.case],
] as const;

function Choice({ on, onClick, children, className = "" }: { on: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return <button type="button" className={`wz-opt ${className} ${on ? "on" : ""}`} aria-pressed={on} onClick={onClick}>{children}</button>;
}

function NoPref({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <>
      <div className="or"><span>or</span></div>
      <button type="button" className={`wz-none ${on ? "on" : ""}`} aria-pressed={on} onClick={onClick}>
        <i />I don&apos;t have a preference
      </button>
    </>
  );
}

export default function Wizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [p, setP] = useState<Prefs>({ budget: 0, cpu: "any", cpuSeries: [], gpu: "any", gpuSeries: [], size: "any" });
  const [custom, setCustom] = useState("");
  const [result, setResult] = useState<Result | null | "none">(null);
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<Prefs>) => setP((o) => ({ ...o, ...patch }));
  const toggle = (key: "cpuSeries" | "gpuSeries", v: string) => set({ [key]: p[key].includes(v) ? p[key].filter((x) => x !== v) : [...p[key], v] });

  const go = (n: number) => { if (n > 0) setTouched(true); setStep(n); };
  const run = () => {
    if (!p.budget) { setTouched(true); setStep(0); return; }
    setBusy(true);
    // small delay so the "generating" state is visible; the search itself is instant
    setTimeout(() => { setResult(generate(p) ?? "none"); setBusy(false); }, 650);
  };
  const openInBuilder = (r: Result) => {
    try { localStorage.setItem("ultratech-build", JSON.stringify({ build: r.build, assembly: false })); } catch {}
    router.push("/pc-builder");
  };

  if (result && result !== "none") {
    const issues = checks(result.build).filter((c) => c.level !== "ok");
    const { draw } = power(result.build);
    return (
      <div className="wz wz-result">
        <div className="wz-res-head">
          <div>
            <span className="eyebrow">Your generated build</span>
            <h2>{tk(result.total)} <em>of {tk(p.budget)} budget</em></h2>
            <p>{issues.length ? issues.map((i) => i.msg).join(" · ") : "Every part is compatible and in stock."} Estimated draw {draw}W.</p>
          </div>
          <div className="wz-meter" style={{ ["--pct" as string]: `${Math.min(100, (result.total / p.budget) * 100)}%` }}><span /><small>{Math.round((result.total / p.budget) * 100)}% of budget used</small></div>
        </div>
        <ul className="wz-parts">
          {result.parts.map((x) => (
            <li key={x.id}>
              <span className="thumb"><ProductArt p={x} /></span>
              <div><span className="cat-tag">{catBySlug(x.cat)!.name}</span><b>{x.name}</b><span className="each">{x.spec}</span></div>
              <strong>{tk(x.price)}</strong>
            </li>
          ))}
        </ul>
        <div className="wz-foot">
          <button className="btn btn-line" onClick={() => setResult(null)}>← Adjust answers</button>
          <button className="btn btn-red" onClick={() => openInBuilder(result)}>Customize in PC Builder →</button>
        </div>
      </div>
    );
  }

  return (
    <div className="wz">
      <ol className="wz-steps">
        {STEPS.map(([label, icon], i) => {
          const missing = i === 0 && touched && !p.budget;
          return (
            <li key={label}>
              <button className={`${i === step ? "on" : ""} ${missing ? "missing" : ""} ${i === 0 && p.budget ? "done" : ""}`} onClick={() => go(i)}>
                <span className="wz-ic">{missing ? "!" : <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: icon }} />}</span>
                {label}{i === 0 && <em>Required</em>}
                {i === 0 && p.budget > 0 && <small>{tk(p.budget)}</small>}
              </button>
            </li>
          );
        })}
      </ol>

      {step > 0 && (
        <label className="switch wz-adv">
          <span>Advanced</span>
          <input type="checkbox" checked={advanced} onChange={(e) => setAdvanced(e.target.checked)} /><span className="track" />
        </label>
      )}

      <div className="wz-body">
        {step === 0 && (
          <>
            <h2>What is your budget?</h2>
            <p>Your budget is crucial in building your PC — we&apos;ll pick the fastest compatible parts that fit it.</p>
            <div className="wz-grid budgets">
              {BUDGETS.map((b) => <Choice key={b} on={p.budget === b} onClick={() => { set({ budget: b }); setCustom(""); }}>{tk(b)}</Choice>)}
            </div>
            <label className="wz-custom">
              <span>or enter your own</span>
              <span className="pre">৳</span>
              <input inputMode="numeric" placeholder="e.g. 75000" value={custom}
                onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 7); setCustom(v); set({ budget: +v >= 30000 ? +v : 0 }); }} />
              {custom && +custom < 30000 && <small>Minimum ৳30,000 for a complete PC</small>}
            </label>
          </>
        )}

        {step === 1 && (
          <>
            <h2>Do you prefer a specific processor / CPU brand?</h2>
            <p>The CPU is the heart of your PC. AMD Ryzen and Intel Core both offer excellent options at every price.</p>
            <div className="vs">
              {(["amd", "intel"] as const).map((b, i) => (
                <div key={b} className="vs-cell">
                  {i === 1 && <span className="vs-x">VS</span>}
                  <Choice className={`brand-card ${b}`} on={p.cpu === b} onClick={() => set({ cpu: p.cpu === b ? "any" : b as CpuPref, cpuSeries: [] })}>
                    <span className="logo">{b === "amd" ? "AMD" : "intel"}</span>
                    <span className="series">{CPU_SERIES[b].map(([n]) => <span key={n}>{n}</span>)}</span>
                  </Choice>
                </div>
              ))}
            </div>
            {advanced && p.cpu !== "any" && (
              <div className="wz-series"><span>Series (optional):</span>
                {CPU_SERIES[p.cpu].map(([n]) => <button key={n} className={p.cpuSeries.includes(n) ? "on" : ""} onClick={() => toggle("cpuSeries", n)}>{n}</button>)}
              </div>
            )}
            <NoPref on={p.cpu === "any"} onClick={() => set({ cpu: "any", cpuSeries: [] })} />
          </>
        )}

        {step === 2 && (
          <>
            <h2>Do you prefer a specific graphics card (GPU) brand?</h2>
            <p>The GPU has the most impact on gaming performance. NVIDIA GeForce and AMD Radeon both offer great cards.</p>
            <div className="vs">
              {(["amd", "nvidia"] as const).map((b, i) => (
                <div key={b} className="vs-cell">
                  {i === 1 && <span className="vs-x">VS</span>}
                  <Choice className={`brand-card ${b === "amd" ? "radeon" : "geforce"}`} on={p.gpu === b} onClick={() => set({ gpu: p.gpu === b ? "any" : b as GpuPref, gpuSeries: [] })}>
                    <span className="logo">{b === "amd" ? <>AMD<br />RADEON</> : <>NVIDIA<br />GEFORCE</>}</span>
                    <span className="series">{GPU_SERIES[b].map(([n]) => <span key={n}>{n}</span>)}</span>
                  </Choice>
                </div>
              ))}
            </div>
            {advanced && (p.gpu === "amd" || p.gpu === "nvidia") && (
              <div className="wz-series"><span>Series (optional):</span>
                {GPU_SERIES[p.gpu].map(([n]) => <button key={n} className={p.gpuSeries.includes(n) ? "on" : ""} onClick={() => toggle("gpuSeries", n)}>{n}</button>)}
              </div>
            )}
            {advanced && (
              <button type="button" className={`wz-none alt ${p.gpu === "none" ? "on" : ""}`} onClick={() => set({ gpu: p.gpu === "none" ? "any" : "none", gpuSeries: [] })}>
                <i />No graphics card — use the processor&apos;s built-in graphics (office / study)
              </button>
            )}
            <NoPref on={p.gpu === "any"} onClick={() => set({ gpu: "any", gpuSeries: [] })} />
          </>
        )}

        {step === 3 && (
          <>
            <h2>Do you prefer a specific chassis / case size?</h2>
            <p>The case size decides its footprint on your desk and how much hardware fits inside.</p>
            <div className="wz-grid sizes">
              {([["small", "Small", "A compact chassis for Micro-ATX boards", ["Micro-ATX"]], ["medium", "Medium", "A mid tower — the most popular choice", ["ATX", "Micro-ATX"]], ["large", "Large", "A full tower with room for big GPUs and 360mm coolers", ["E-ATX", "ATX"]]] as const).map(([k, t, d, tags]) => (
                <Choice key={k} className="size-card" on={p.size === k} onClick={() => set({ size: p.size === k ? "any" : k as SizePref })}>
                  <b>{t}</b><span>{d}</span>
                  <span className="tags">{tags.map((x) => <em key={x}>{x}</em>)}</span>
                </Choice>
              ))}
            </div>
            <NoPref on={p.size === "any"} onClick={() => set({ size: "any" })} />
          </>
        )}

        {result === "none" && (
          <p className="wz-fail">No complete build fits {tk(p.budget)} with these preferences. Try a higher budget or remove a preference.</p>
        )}
      </div>

      <div className="wz-foot">
        {step > 0 ? <button className="btn btn-line" onClick={() => go(step - 1)}>← Back</button> : <Link href="/pc-builder" className="btn btn-line">PC Builder</Link>}
        <button className="btn btn-red wz-gen" disabled={!p.budget || busy} onClick={run}>
          {busy ? <span className="spin" /> : <svg viewBox="0 0 24 24"><path d="m15 4 5 5L9 20H4v-5zM18 2l4 4M3 3l2 2M7 2v2M2 7h2" /></svg>}
          {busy ? "Generating…" : "Generate Build"}
        </button>
        {step < 3 ? <button className="btn btn-line" onClick={() => go(step + 1)}>Next →</button> : <span className="wz-spacer" />}
      </div>
    </div>
  );
}
