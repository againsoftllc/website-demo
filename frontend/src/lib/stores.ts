export type Branch = { id: string; name: string; address: string; phone: string; hours: string; mapQuery: string };

export const BRANCHES: Branch[] = [
  {
    id: "showroom",
    name: "Showroom",
    address: "Shop #511-512, Level 5, ECS Computer City, Multiplan Center, New Elephant Road, Dhaka-1205",
    phone: "01771-833944",
    hours: "Wed – Mon, 10:00 – 20:00 · Tuesday closed",
    mapQuery: "Ultra Technology, Multiplan Center, New Elephant Road, Dhaka 1205",
  },
  {
    id: "service",
    name: "RMA & Service Center",
    address: "Suite 1413, Level 14, Multiplan Center, New Elephant Road, Dhaka-1205",
    phone: "01898-883487",
    hours: "Wed – Mon, 10:00 – 20:00 · Tuesday closed",
    mapQuery: "Multiplan Center, New Elephant Road, Dhaka 1205",
  },
];

/** Schedule both branches share, in Dhaka time (hours 0–23, day 0 = Sunday) */
export const STORE_HOURS = { open: 10, close: 20, closedDay: 2 };

/** Google Maps directions from the visitor's current location */
export const directionsUrl = (b: Branch) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`;
/** Keyless Google Maps embed for an <iframe> */
export const embedUrl = (b: Branch) => `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&z=17&output=embed`;

export const PHONES: [string, string][] = [
  ["Sales & Orders", "01771-833944"],
  ["Online Support", "01898-883491"],
  ["Corporate / Bulk", "01898-883492"],
  ["Warranty", "01898-883486"],
  ["Service Center", "01898-883487"],
];

export const tel = (n: string) => `tel:+88${n.replace(/-/g, "")}`;
export const WA_NUMBER = "8801771833944";
/** the store's WhatsApp chat (footer, socials) */
export const WA_URL = `https://api.whatsapp.com/send?phone=${WA_NUMBER}`;
/** the same chat with a message typed in for the customer */
export const waLink = (text: string) => `${WA_URL}&text=${encodeURIComponent(text)}`;
