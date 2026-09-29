/* Shared by the cart page and checkout so prices and codes always agree. */

export type ShipKey = "dhaka" | "outside" | "pickup";
export const SHIPPING: Record<ShipKey, { label: string; fee: number; eta: string; note: string }> = {
  dhaka: { label: "Inside Dhaka City", fee: 70, eta: "Within 24 hours", note: "Up to 500g. Heavier or larger items may cost more — we'll confirm by phone." },
  outside: { label: "Outside Dhaka (Courier)", fee: 150, eta: "2–3 working days", note: "Courier charge is paid by the customer. Partial advance payment required." },
  pickup: { label: "Pickup From Store", fee: 0, eta: "Ready in 2 hours", note: "Shop #511-512, Level 5, ECS Computer City, Multiplan Center." },
};

/** Divisions of Bangladesh; only Dhaka city can use in-city delivery and cash on delivery. */
export const REGIONS = ["Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Rangpur", "Mymensingh"];

/** demo promo codes: code → % off the items subtotal */
export const COUPONS: Record<string, number> = { ULTRA10: 10, WELCOME5: 5 };
/** demo gift certificates: code → fixed amount */
export const GIFTS: Record<string, number> = { GIFT500: 500, GIFT1000: 1000 };

export type PayKey = "online" | "cod" | "emi";
export const PAYMENTS: Record<PayKey, { label: string; hint: string }> = {
  online: { label: "Credit / Debit Card, bKash, Nagad, DBBL Nexus", hint: "Secure payment via SSLCOMMERZ" },
  cod: { label: "Cash on Delivery", hint: "Inside Dhaka only" },
  emi: { label: "0% EMI (Credit Card)", hint: "29 banks · 3 to 36 months" },
};
export const EMI_BANKS = ["BRAC Bank", "City Bank", "Eastern Bank", "Dutch-Bangla Bank", "Standard Chartered", "Prime Bank", "Mutual Trust Bank", "Southeast Bank"];
export const EMI_MONTHS = [3, 6, 9, 12, 18, 24, 36];
/** EMI needs a minimum order value */
export const EMI_MIN = 5000;

export const discountFor = (subtotal: number, coupon?: string) => (coupon && COUPONS[coupon] ? Math.round((subtotal * COUPONS[coupon]) / 100) : 0);

export type Order = {
  id: string;
  date: string;
  name: string;
  phone: string;
  total: number;
  items: { name: string; qty: number; price: number }[];
  ship: ShipKey;
  pay: PayKey;
};
export const ORDERS_KEY = "ultratech-orders";
