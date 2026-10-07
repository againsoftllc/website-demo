import { ORDERS_KEY, type Order, type OrderStatus, type PayKey, type ShipKey } from "./checkout";
import { PRODUCTS } from "./products";

/* Sample order history for the account dashboard, so a fresh demo login has something to show. */

const PLAN: { daysAgo: number; status: OrderStatus; paid: boolean; pay: PayKey; ship: ShipKey; picks: [number, number][] }[] = [
  { daysAgo: 1, status: "pending", paid: false, pay: "online", ship: "dhaka", picks: [[3, 1]] },
  { daysAgo: 2, status: "pending", paid: false, pay: "cod", ship: "dhaka", picks: [[17, 1], [42, 2]] },
  { daysAgo: 4, status: "processing", paid: true, pay: "online", ship: "outside", picks: [[8, 1]] },
  { daysAgo: 9, status: "completed", paid: true, pay: "online", ship: "pickup", picks: [[25, 1], [60, 1]] },
  { daysAgo: 21, status: "completed", paid: true, pay: "cod", ship: "dhaka", picks: [[33, 1]] },
  { daysAgo: 35, status: "cancelled", paid: false, pay: "online", ship: "outside", picks: [[51, 1]] },
];

const FEES: Record<ShipKey, number> = { dhaka: 70, outside: 150, pickup: 0 };

export function makeDemoOrders(name: string, email: string): Order[] {
  const now = Date.now();
  return PLAN.map((o, n) => {
    const items = o.picks.map(([i, qty]) => {
      const p = PRODUCTS[i % PRODUCTS.length];
      return { name: p.name, qty, price: p.price };
    });
    return {
      id: `UT-DEMO${n + 1}`,
      date: new Date(now - o.daysAgo * 864e5).toISOString(),
      name,
      email,
      status: o.status,
      paid: o.paid,
      phone: "01712345678",
      total: items.reduce((s, i) => s + i.price * i.qty, 0) + FEES[o.ship],
      items,
      ship: o.ship,
      pay: o.pay,
    };
  });
}

/** Adds the sample orders for this account, replacing any earlier demo set it had. */
export function seedDemoOrders(name: string, email: string) {
  try {
    const mine = (o: Order) => o.id.startsWith("UT-DEMO") && o.email?.toLowerCase() === email.toLowerCase();
    const rest: Order[] = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]").filter((o: Order) => !mine(o));
    localStorage.setItem(ORDERS_KEY, JSON.stringify([...makeDemoOrders(name, email), ...rest]));
  } catch {}
}
