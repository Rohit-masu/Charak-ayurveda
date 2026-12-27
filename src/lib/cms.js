// Website content edited in the Charak admin panel (charak-app, "Website" section).
//
// The data files in src/data stay the built-in copy. When VITE_CMS_URL is set, the admin's products, offers,
// contact details, cart settings and announcement lines are copied over them before the page first renders.
// If the admin panel cannot be reached, the last copy seen (localStorage) or else the built-in data is used,
// so the shop never shows an empty page because of the server.
import placeholderOil from "../assets/img/real/placeholder-oil.webp";
import { categories, offers, productById, products } from "../data/products";
import { contact, legal } from "../data/site";
import { announcements, store } from "../data/store";

const CMS_URL = (import.meta.env.VITE_CMS_URL || "").replace(/\/+$/, "");
const CACHE = "charak-cms-v1";
// How long the first paint waits for fresh content: longer when there is no saved copy to fall back on.
const WAIT_FIRST_MS = 2500;
const WAIT_CACHED_MS = 1200;

const text = (v, fallback = "") => (typeof v === "string" ? v : fallback);
const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim()) : []);
const amount = (v) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null);

// The built-in products, kept before any change, so a product keeps its own photo, cut-out and colours.
const builtIn = new Map(products.map((p) => [p.id, { ...p }]));
const newProductLook = { ...builtIn.values().next().value, images: [placeholderOil], cutout: undefined, theme: { deep: "#2B5E41", accent: "#D9B25A", tint: "#F3F1EA" } };

function applyProducts(list_) {
  const next = [];
  for (const p of list_) {
    const price = amount(p?.price);
    if (!p || typeof p.id !== "string" || !p.id || price === null) continue;
    const own = builtIn.get(p.id) ?? newProductLook;
    next.push({
      ...own,
      id: p.id,
      name: text(p.name, own.name),
      category: text(p.category, own.category),
      size: text(p.size),
      badge: text(p.badge),
      tagline: text(p.tagline),
      description: text(p.description),
      highlights: list(p.highlights),
      ingredients: list(p.ingredients),
      directions: text(p.directions),
      price,
      mrp: amount(p.mrp) && amount(p.mrp) > price ? p.mrp : null,
      // A photo added in the admin panel replaces the card photo; the hero keeps the pack cut-out.
      images: typeof p.image === "string" && p.image.startsWith("/") ? [CMS_URL + p.image] : own.images,
    });
  }
  if (next.length === 0) return; // never empty the shop
  products.splice(0, products.length, ...next);
  categories.splice(0, categories.length, "All", ...new Set(next.map((p) => p.category)));
}

function applyOffers(list_) {
  const next = list_
    .filter((o) => o && typeof o.id === "string" && amount(o.price) !== null && Array.isArray(o.items))
    .map((o) => ({ id: o.id, title: text(o.title), tag: text(o.tag), text: text(o.text), items: list(o.items), price: o.price }))
    .filter((o) => o.items.length > 1 && o.items.every((id) => productById(id)));
  offers.splice(0, offers.length, ...next);
}

function applyContact(c) {
  if (/^91\d{10}$/.test(c.whatsappNumber ?? "")) contact.whatsappNumber = c.whatsappNumber;
  if (text(c.phoneDisplay)) {
    contact.phoneDisplay = c.phoneDisplay;
    const digits = c.phoneDisplay.replace(/\D/g, "");
    if (digits.length >= 10) contact.phoneHref = `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
  }
  // The website's email stays until the admin panel has one.
  if (text(c.email)) contact.email = c.email;
  if (text(c.address)) {
    contact.address = c.address;
    contact.mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.address);
  }
  if (text(c.hours)) contact.hours = c.hours;
}

function apply(data) {
  if (!data || data.version !== 1) return;
  if (Array.isArray(data.products)) applyProducts(data.products);
  if (Array.isArray(data.offers)) applyOffers(data.offers);
  if (data.contact) applyContact(data.contact);
  if (data.business) {
    if (text(data.business.legalName)) legal.company = data.business.legalName;
    if (text(data.business.gstin)) legal.gstin = data.business.gstin;
    if (text(data.business.udyam)) legal.udyam = data.business.udyam;
  }
  if (data.store) {
    if (amount(data.store.gstRate) !== null) store.gstRate = data.store.gstRate;
    if (typeof data.store.pricesIncludeGst === "boolean") store.pricesIncludeGst = data.store.pricesIncludeGst;
    if (text(data.store.checkoutNote)) store.checkoutNote = data.store.checkoutNote;
  }
  if (data.announcements && Array.isArray(data.announcements.lines)) {
    announcements.splice(0, announcements.length, ...list(data.announcements.lines));
  }
}

async function fetchFresh(waitMs) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), waitMs);
  try {
    const res = await fetch(`${CMS_URL}/api/public/site`, { signal: abort.signal, credentials: "omit", cache: "no-cache" });
    if (!res.ok) return null;
    const data = await res.json();
    try {
      localStorage.setItem(CACHE, JSON.stringify(data));
    } catch {
      /* storage full or blocked: fine */
    }
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** Resolves when the page may render. Never rejects. */
export async function loadCms() {
  if (!CMS_URL) return;
  let cached = null;
  try {
    cached = JSON.parse(localStorage.getItem(CACHE) || "null");
  } catch {
    cached = null;
  }
  // Fresh content first, so an edit in the admin panel shows on the next reload;
  // the saved copy is used only when the admin panel does not answer in time.
  apply((await fetchFresh(cached ? WAIT_CACHED_MS : WAIT_FIRST_MS)) ?? cached);
}
