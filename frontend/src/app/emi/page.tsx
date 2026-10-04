import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EMI Details",
  description: "Buy from Ultra Technology on EMI for up to 36 months with credit cards from 31+ banks. EMI terms, conditions, partner banks and charges.",
};

const TENURES = [3, 6, 9, 12, 18, 24, 30, 36];
const CARDS = ["VISA", "Mastercard", "AMEX"] as const;

type Bank = {
  name: string;
  /** SSLCOMMERZ EMI charge (%) per tenure in TENURES order; null = not available */
  rates?: (number | null)[];
  cards?: Record<(typeof CARDS)[number], boolean>;
};

/* Banks without `rates` show a "call us" note until their charges are added. */
const BANKS: Bank[] = [
  { name: "AB Bank PLC", rates: [3.09, 4.71, 6.95, 9.29, null, null, null, null], cards: { VISA: true, Mastercard: false, AMEX: false } },
  { name: "Al-Arafah Islami Bank PLC" },
  { name: "Bank Asia Limited" },
  { name: "Citizens Bank PLC" },
  { name: "City Bank PLC" },
  { name: "Community Bank Bangladesh Limited" },
  { name: "Dhaka Bank PLC" },
  { name: "Dutch-Bangla Bank PLC" },
  { name: "Eastern Bank PLC" },
  { name: "Exim Bank" },
  { name: "IFIC Bank" },
  { name: "Islami Bank Bangladesh PLC" },
  { name: "Jamuna Bank Limited" },
  { name: "LankaBangla Finance Limited" },
  { name: "Meghna Bank Limited" },
  { name: "Mercantile Bank PLC" },
  { name: "Midland Bank Limited" },
  { name: "Modhumoti Bank PLC" },
  { name: "Mutual Trust Bank PLC" },
  { name: "National Credit & Commerce Bank PLC" },
  { name: "National Bank Limited" },
  { name: "NRB Bank Limited" },
  { name: "NRB Commercial Bank" },
  { name: "One Bank PLC" },
  { name: "Premier Bank" },
  { name: "Prime Bank" },
  { name: "Pubali Bank Limited" },
  { name: "Shahjalal Islami Bank Limited" },
  { name: "Shimanto Bank" },
  { name: "SBAC Bank" },
  { name: "Southeast Bank PLC" },
  { name: "Standard Bank Limited" },
  { name: "Standard Chartered Bank" },
  { name: "Trust Bank Limited" },
  { name: "United Commercial Bank PLC" },
];

const TERMS = [
  "ULTRA TECHNOLOGY থেকে যেকোনো পণ্য EMI এর আওতায় কেনা যাবে।",
  "শুধুমাত্র ক্রেডিট কার্ডের মাধ্যমে কেনার ক্ষেত্রে এই সুবিধা পাওয়া যাবে।",
  "৫০০০ (পাঁচ হাজার) টাকার বেশি মূল্যের যেকোনো পণ্য ক্রয়ের ক্ষেত্রে EMI উপভোগ করা যাবে।",
  "৩ থেকে ৩৬ মাস (ব্যাংক ভেদে) পর্যন্ত EMI এর সুবিধা উপভোগ করা যাবে।",
  "এই মুহূর্তে ৩১টি প্রধান ব্যাংকের ক্রেডিট কার্ডের মাধ্যমে EMI সুবিধা উপভোগ করা যাবে।",
  "EMI এর জন্য SSLCOMMERZ কর্তৃক EMI চার্জ প্রযোজ্য, যা EMI এর সময়সীমার সাথে পরিবর্তনশীল।",
  "EMI সংক্রান্ত সকল প্রকার অফার যেকোনো সময় পরিবর্তন করার সকল প্রকার অধিকার ULTRA TECHNOLOGY সংরক্ষণ করে।",
];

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
