import type { Metadata } from "next";
import Link from "next/link";
import { BANKS, CARDS, TENURES, TERMS } from "@/lib/emi";

export const metadata: Metadata = {
  title: "EMI Details",
  description: "Buy from Ultra Technology on EMI for up to 36 months with credit cards from 31+ banks. EMI terms, conditions, partner banks and charges.",
};

export default function EmiPage() {
  return (
    <div className="wrap info-page">
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>EMI Details</b></nav>

      <header className="tc-head">
        <span className="eyebrow">EMI Terms &amp; Conditions</span>
        <h1>Ultra Technology EMI</h1>
        <p lang="bn">ULTRA TECHNOLOGY থেকে পণ্য ক্রয়ে পাচ্ছেন <b>৩৬ মাস</b> পর্যন্ত EMI সুবিধা। অনলাইন এবং অফলাইন উভয় ক্ষেত্রেই উপভোগ করতে পারবেন।</p>
      </header>

      <div className="emi-stats">
        <div><b>36</b><span>months max tenure</span></div>
        <div><b>৳5,000+</b><span>minimum purchase</span></div>
        <div><b>{BANKS.length}</b><span>partner banks</span></div>
        <div><b>Credit card</b><span>online &amp; in-store</span></div>
      </div>

      <section className="emi-sec">
        <h2>EMI (Equated Monthly Installment) Terms &amp; Conditions</h2>
        <ol className="emi-terms" lang="bn">{TERMS.map((t, i) => <li key={i}><em>{i + 1}</em>{t}</li>)}</ol>
      </section>

      <section className="emi-sec">
        <h2>Banks with EMI facility &amp; charges</h2>
        <p className="emi-note">Tap a bank to see its SSLCOMMERZ EMI charge for each tenure and the supported card types.</p>
        <div className="emi-banks">
          {BANKS.map((b) => (
            <details key={b.name} className="emi-bank">
              <summary>
                <span className="ic"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M12 3 2 9h20z" /></svg></span>
                <b>{b.name}</b>
                <svg className="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
              </summary>
              {b.rates ? (
                <div className="emi-detail">
                  <div className="emi-table" role="table" aria-label={`${b.name} EMI charges`}>
                    {TENURES.map((m, i) => (
                      <div key={m} role="row" className={b.rates![i] == null ? "na" : ""}>
                        <span role="cell">{m} months</span>
                        <b role="cell">{b.rates![i] == null ? "N/A" : `${b.rates![i]}%`}</b>
                      </div>
                    ))}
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
      </section>

      <div className="tc-help emi-help">
        <b>Need help choosing an EMI plan?</b>
        <p>Call <a href="tel:+8801771833944">01771-833944</a> or visit our showroom at Multiplan Center. Also see our <Link href="/terms#payment">Payment Terms</Link>.</p>
      </div>
    </div>
  );
}
