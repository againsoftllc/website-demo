"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EMI_MIN } from "@/lib/checkout";
import { tk } from "@/lib/data";
import { BANKS, CARDS, TENURES } from "@/lib/emi";

/** EMI plans for one price: pick a bank to see the charge, monthly amount and total for each tenure. */
export default function EmiModal({ name, price, onClose }: { name: string; price: number; onClose: () => void }) {
  const [bank, setBank] = useState(() => BANKS.find((b) => b.rates)?.name ?? BANKS[0].name);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const b = BANKS.find((x) => x.name === bank)!;
  const plans = b.rates ? TENURES.flatMap((m, i) => (b.rates![i] == null ? [] : [{ m, rate: b.rates![i]!, total: Math.round(price * (1 + b.rates![i]! / 100)) }])) : [];

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; prev?.focus(); };
  }, [onClose]);

  // portalled: the buy box is sticky, which would trap the modal under the site header
  return createPortal(
    <div className="modal-bg" onClick={onClose}>
      <div className="modal emi-modal" role="dialog" aria-modal="true" aria-labelledby="emi-m-h" onClick={(e) => e.stopPropagation()}>
        <button ref={closeBtn} className="modal-x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
        <span className="eyebrow">EMI plans</span>
        <h2 id="emi-m-h">Pay in monthly installments</h2>
        <p className="emi-m-for">{name} · <b>{tk(price)}</b></p>

        {price < EMI_MIN ? (
          <p className="emi-m-note">EMI is available on purchases above {tk(EMI_MIN)}.</p>
        ) : (
          <>
            <label className="emi-m-bank">
              <span>Bank</span>
              <select value={bank} onChange={(e) => setBank(e.target.value)}>{BANKS.map((x) => <option key={x.name}>{x.name}</option>)}</select>
            </label>
            {plans.length ? (
              <>
                <table className="emi-mtable">
                  <thead><tr><th>Tenure</th><th>EMI charge</th><th>Monthly</th><th>Total payable</th></tr></thead>
                  <tbody>
                    {plans.map(({ m, rate, total }) => (
                      <tr key={m}><td>{m} months</td><td>{rate}%</td><td><b>{tk(Math.round(total / m))}</b></td><td>{tk(total)}</td></tr>
                    ))}
                  </tbody>
                </table>
                {b.cards && <ul className="emi-cards">{CARDS.map((c) => <li key={c} className={b.cards![c] ? "ok" : ""}><b>{c}</b>{b.cards![c] ? "Available" : "Not available"}</li>)}</ul>}
              </>
            ) : (
              <p className="emi-m-note">Charges for {b.name} are being updated. Call <a href="tel:+8801771833944">01771-833944</a> for the current rate.</p>
            )}
          </>
        )}

        <ul className="emi-m-terms">
          <li>Credit cards only — online and at our showroom.</li>
          <li>The EMI charge is set by SSLCOMMERZ and changes with the tenure.</li>
        </ul>
        <Link href="/emi" className="emi-m-more" onClick={onClose}>Full EMI terms &amp; all {BANKS.length} banks →</Link>
      </div>
    </div>,
    document.body,
  );
}
