/* EMI partner banks, tenures and charges — shared by the EMI page and the product EMI modal */

export const TENURES = [3, 6, 9, 12, 18, 24, 30, 36];
export const CARDS = ["VISA", "Mastercard", "AMEX"] as const;

export type Bank = {
  name: string;
  /** SSLCOMMERZ EMI charge (%) per tenure in TENURES order; null = not available */
  rates?: (number | null)[];
  cards?: Record<(typeof CARDS)[number], boolean>;
};

/* Banks without `rates` show a "call us" note until their charges are added. */
export const BANKS: Bank[] = [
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

export const TERMS = [
  "ULTRA TECHNOLOGY থেকে যেকোনো পণ্য EMI এর আওতায় কেনা যাবে।",
  "শুধুমাত্র ক্রেডিট কার্ডের মাধ্যমে কেনার ক্ষেত্রে এই সুবিধা পাওয়া যাবে।",
  "৫০০০ (পাঁচ হাজার) টাকার বেশি মূল্যের যেকোনো পণ্য ক্রয়ের ক্ষেত্রে EMI উপভোগ করা যাবে।",
  "৩ থেকে ৩৬ মাস (ব্যাংক ভেদে) পর্যন্ত EMI এর সুবিধা উপভোগ করা যাবে।",
  "এই মুহূর্তে ৩১টি প্রধান ব্যাংকের ক্রেডিট কার্ডের মাধ্যমে EMI সুবিধা উপভোগ করা যাবে।",
  "EMI এর জন্য SSLCOMMERZ কর্তৃক EMI চার্জ প্রযোজ্য, যা EMI এর সময়সীমার সাথে পরিবর্তনশীল।",
  "EMI সংক্রান্ত সকল প্রকার অফার যেকোনো সময় পরিবর্তন করার সকল প্রকার অধিকার ULTRA TECHNOLOGY সংরক্ষণ করে।",
];
