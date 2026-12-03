import { store } from "../data/store";

const fmt = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 0 });

export const inr = (n) => `₹${fmt.format(Math.round(n * 100) / 100)}`;

export const percentOff = (price, mrp) => (price != null && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);

// Splits a cart subtotal into the amounts the cart shows, following store.pricesIncludeGst.
export function totalsFor(subtotal) {
  const rate = store.gstRate / 100;
  if (store.pricesIncludeGst) {
    const gst = subtotal - subtotal / (1 + rate);
    return { subtotal, gst, total: subtotal, included: true };
  }
  const gst = subtotal * rate;
  return { subtotal, gst, total: subtotal + gst, included: false };
}

export const gstLabel = () => (store.pricesIncludeGst ? "Incl. GST" : `+ ${store.gstRate}% GST`);
