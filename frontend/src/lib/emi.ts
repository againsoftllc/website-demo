/* EMI partner banks, tenures and charges — shared by the EMI page and the product EMI modal */

export const TENURES = [3, 6, 9, 12, 18, 24, 30, 36];
export const CARDS = ["VISA", "Mastercard", "AMEX"] as const;

export type Bank = {
  name: string;
  /** SSLCOMMERZ EMI charge (%) per tenure in TENURES order; null = not available */
  rates?: (number | null)[];
  cards?: Record<(typeof CARDS)[number], boolean>;
};

/* SSLCOMMERZ EMI charges per bank. Banks without `rates` show a "call us" note until their charges are added. */
export const BANKS: Bank[] = [
  { name: "Al-Arafah Islami Bank", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "AB Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Bank Asia Limited", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "Brac Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "City Bank Limited", rates: [6.29, 7.96, 10.26, 12.67, 16.49, 22.01, 23.47, 28.07] },
  { name: "Dhaka Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "Dutch Bangla Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Eastern Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Jamuna Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Lanka Bangla Finance", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "Mutual Trust Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Islami Bank Bangladesh", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "NCC Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Shahjalal Islami Bank", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "South East Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Standard Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "Standard Chartered Bank", rates: [5.75, 7.98, 10.92, 14.02, 17.97, 23.69, null, 31.67] },
  { name: "NRB Commercial Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "NRB Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "Meghna Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "SBAC Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "Midland Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "Exim Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "Prime Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "United Commercial Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, null, null] },
  { name: "Community Bank Bangladesh Ltd.", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "One Bank Limited", rates: [5.20, 6.85, 9.14, 11.52, null, null, null, null] },
  { name: "Trust Bank Ltd.", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
  { name: "Mercantile Bank", rates: [5.20, 6.85, 9.14, 11.52, 15.31, 20.76, 22.21, 26.76] },
];

/** 5.2 → "5.20%" — charges are always shown with two decimals, as the banks publish them */
export const pct = (n: number) => `${n.toFixed(2)}%`;

export const TERMS = [
  "ULTRA TECHNOLOGY থেকে যেকোনো পণ্য EMI এর আওতায় কেনা যাবে।",
  "শুধুমাত্র ক্রেডিট কার্ডের মাধ্যমে কেনার ক্ষেত্রে এই সুবিধা পাওয়া যাবে।",
  "৫০০০ (পাঁচ হাজার) টাকার বেশি মূল্যের যেকোনো পণ্য ক্রয়ের ক্ষেত্রে EMI উপভোগ করা যাবে।",
  "৩ থেকে ৩৬ মাস (ব্যাংক ভেদে) পর্যন্ত EMI এর সুবিধা উপভোগ করা যাবে।",
  `এই মুহূর্তে ${BANKS.length.toLocaleString("bn-BD")}টি প্রধান ব্যাংকের ক্রেডিট কার্ডের মাধ্যমে EMI সুবিধা উপভোগ করা যাবে।`,
  "EMI এর জন্য SSLCOMMERZ কর্তৃক EMI চার্জ প্রযোজ্য, যা EMI এর সময়সীমার সাথে পরিবর্তনশীল।",
  "EMI সংক্রান্ত সকল প্রকার অফার যেকোনো সময় পরিবর্তন করার সকল প্রকার অধিকার ULTRA TECHNOLOGY সংরক্ষণ করে।",
];
