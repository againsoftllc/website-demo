"use client";

import { useMemo, useState } from "react";
import { BANKS, CARDS, TENURES, pct, type Bank } from "@/lib/emi";

const OPEN_FIRST = 3;
const rateAt = (b: Bank, m: number) => b.rates?.[TENURES.indexOf(m)] ?? null;
const longest = (b: Bank) => Math.max(...TENURES.filter((m) => rateAt(b, m) != null));
/* only tenures some banks don't offer are worth filtering by */
const FILTERS = TENURES.filter((m) => BANKS.some((b) => rateAt(b, m) == null));
/* "Dutch Bangla Bank Limited" → "dbbl", so the short names people type also match */
const initials = (name: string) => name.toLowerCase().split(/[\s-]+/).map((w) => w[0]).join("");

/** EMI page bank list: search by name, filter by tenure; the first few results start open. */
export default function EmiBanks() {
  const [q, setQ] = useState("");
  const [tenure, setTenure] = useState(0); // 0 = any
  const [toggled, setToggled] = useState<Record<string, boolean>>({}); // opened / closed by hand, reset when the list changes

  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return BANKS.filter((b) => (!tenure || rateAt(b, tenure) != null) && words.every((w) => b.name.toLowerCase().includes(w) || initials(b.name).startsWith(w)));
  }, [q, tenure]);

  const search = (v: string) => { setQ(v); setToggled({}); };
  const pick = (m: number) => { setTenure(m); setToggled({}); };

  return (
    <>
      <div className="hc-search">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <input value={q} onChange={(e) => search(e.target.value)} placeholder="Search your bank — e.g. City, EBL, DBBL" aria-label="Search banks" />
        {q && <button type="button" onClick={() => search("")} aria-label="Clear search">✕</button>}
      </div>
      <div className="hc-cats" role="group" aria-label="Filter by tenure">
        <button type="button" aria-pressed={!tenure} className={!tenure ? "on" : ""} onClick={() => pick(0)}>All banks</button>
        {FILTERS.map((m) => <button key={m} type="button" aria-pressed={tenure === m} className={tenure === m ? "on" : ""} onClick={() => pick(m)}>{m} months</button>)}
      </div>
      <p className="emi-count" aria-live="polite">
        {list.length === BANKS.length ? `${BANKS.length} banks` : `${list.length} of ${BANKS.length} banks`}{tenure ? ` offer ${tenure}-month EMI` : ""}
      </p>

      {list.length ? (
        <div className="emi-banks">
          {list.map((b, i) => (
            <details
              key={b.name} className="emi-bank" open={toggled[b.name] ?? i < OPEN_FIRST}
              onToggle={(e) => { const open = e.currentTarget.open; setToggled((t) => (t[b.name] === open ? t : { ...t, [b.name]: open })); }}
            >
              <summary>
                <span className="ic"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M12 3 2 9h20z" /></svg></span>
                <b>{b.name}</b>
                {b.rates && <small>Up to {longest(b)} months</small>}
                <svg className="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
              </summary>
              {b.rates ? (
                <div className="emi-detail">
                  <div className="emi-table" role="table" aria-label={`${b.name} EMI charges`}>
                    {TENURES.map((m) => {
                      const r = rateAt(b, m);
                      return (
                        <div key={m} role="row" className={r == null ? "na" : m === tenure ? "on" : ""}>
                          <span role="cell">{m} months</span>
                          <b role="cell">{r == null ? "N/A" : pct(r)}</b>
                        </div>
                      );
                    })}
                  </div>
                  {b.cards && (
                    <ul className="emi-cards">
                      {CARDS.map((c) => <li key={c} className={b.cards![c] ? "ok" : ""}><b>{c}</b>{b.cards![c] ? "Available" : "Not available"}</li>)}
                    </ul>
                  )}
                </div>
              ) : (
                <p className="emi-detail emi-pending">Charge details for this bank are being updated. Call <a href="tel:+8801771833944">01771-833944</a> for the current rate.</p>
              )}
            </details>
          ))}
        </div>
      ) : (
        <p className="hc-empty">No bank matches “{q}”{tenure ? ` with ${tenure}-month EMI` : ""}. Call <a href="tel:+8801771833944">01771-833944</a> to ask about your card.</p>
      )}
    </>
  );
}
