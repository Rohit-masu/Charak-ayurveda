import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { coverImage, fullName, offerMrp, offers, productById } from "../data/products";
import { inr, totalsFor } from "./price";

// Cart kept in localStorage. A line is { key, qty } where key is a product id or an offer id; names, prices and
// images are looked up from data on every render so a price change in data (or later, the admin API) applies at once.
const STORAGE = "charak-cart-v1";
const CartContext = createContext(null);

function resolve(key) {
  const product = productById(key);
  if (product) return { kind: "product", name: fullName(product), sub: product.size, price: product.price, image: coverImage(product), source: product };
  const offer = offers.find((o) => o.id === key);
  if (offer) {
    const items = offer.items.map(productById).filter(Boolean);
    return { kind: "offer", name: offer.title, sub: `${items.length} packs · worth ${inr(offerMrp(offer))}`, price: offer.price, image: coverImage(items[0]), images: items.map(coverImage), source: offer };
  }
  return null;
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE) || "[]");
    return Array.isArray(raw) ? raw.filter((l) => l && resolve(l.key) && l.qty > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(load);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((key, qty = 1, { openDrawer = false } = {}) => {
    // A product or offer hidden in the admin panel cannot be added.
    if (!resolve(key)) return;
    setLines((prev) => {
      const found = prev.find((l) => l.key === key);
      return found ? prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) : [...prev, { key, qty }];
    });
    const item = resolve(key);
    setToast({ id: Date.now(), name: item?.name, image: item?.image });
    if (openDrawer) setOpen(true);
  }, []);

  const setQty = useCallback((key, qty) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l))));
  }, []);

  const remove = useCallback((key) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const items = lines.map((l) => ({ ...l, ...resolve(l.key) })).filter((l) => l.name);
    const subtotal = items.reduce((s, l) => s + l.price * l.qty, 0);
    const count = items.reduce((s, l) => s + l.qty, 0);
    return { items, count, totals: totalsFor(subtotal), add, setQty, remove, clear, open, setOpen, toast };
  }, [lines, add, setQty, remove, clear, open, toast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// oxlint-disable-next-line react/only-export-components -- the hook lives beside its provider
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
