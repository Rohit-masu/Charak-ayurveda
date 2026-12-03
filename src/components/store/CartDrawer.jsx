import { useEffect, useRef } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import PackImage from "./PackImage";
import { useCart } from "../../lib/cart";
import { inr } from "../../lib/price";
import { orderUrl } from "../../lib/whatsapp";
import { scrollToHash } from "../../lib/motion";
import { store } from "../../data/store";

function Qty({ value, onChange, label }) {
  return (
    <div className="inline-flex items-center rounded-full border border-sandstone bg-paper" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => onChange(value - 1)} className="grid h-8 w-8 place-items-center text-charcoal/70 hover:text-charcoal" aria-label="Decrease quantity">
        <Minus size={13} />
      </button>
      <span className="w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" onClick={() => onChange(value + 1)} className="grid h-8 w-8 place-items-center text-charcoal/70 hover:text-charcoal" aria-label="Increase quantity">
        <Plus size={13} />
      </button>
    </div>
  );
}

export function CartToast() {
  const { toast, setOpen } = useCart();
  if (!toast) return null;
  return (
    <div
      key={toast.id}
      role="status"
      className="fixed right-4 top-[7.5rem] z-[75] flex w-[min(92vw,360px)] animate-[fade-up_0.5s_cubic-bezier(0.22,1,0.36,1)] items-center gap-3 rounded-2xl border border-sandstone bg-paper p-3 pr-4 shadow-[0_24px_50px_-20px_rgba(31,42,34,0.45)] sm:right-8"
    >
      <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sand p-1">
        <PackImage src={toast.image} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-brand-dark">
          <CheckCircle2 size={14} /> Added to cart
        </span>
        <span className="mt-0.5 block truncate text-sm text-charcoal">{toast.name}</span>
      </span>
      <button type="button" onClick={() => setOpen(true)} className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal underline underline-offset-4">
        View
      </button>
    </div>
  );
}

export default function CartDrawer() {
  const { items, count, totals, setQty, remove, open, setOpen } = useCart();
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    window.lenis?.stop();
    const opener = document.activeElement;
    closeBtn.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.lenis?.start();
      opener?.focus?.();
    };
  }, [open, setOpen]);

  const shop = () => {
    setOpen(false);
    setTimeout(() => scrollToHash("#products"), 300);
  };

  return (
    <div className={`fixed inset-0 z-[90] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-forest/50 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        inert={open ? undefined : ""}
        data-lenis-prevent
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-ivory transition-[transform,visibility,box-shadow] duration-700 ease-lux ${
          open ? "visible translate-x-0 shadow-2xl" : "invisible translate-x-full shadow-none"
        }`}
      >
        <header className="flex items-center justify-between border-b border-sandstone px-6 py-5">
          <p className="font-display text-2xl text-charcoal">
            Your cart <span className="text-base text-charcoal/45">({count})</span>
          </p>
          <button
            ref={closeBtn}
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 text-charcoal hover:bg-charcoal hover:text-ivory"
          >
            <X size={17} />
            <span className="sr-only">Close cart</span>
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-sand text-gold-dark">
              <ShoppingBag size={30} strokeWidth={1.3} />
            </span>
            <p className="font-display text-2xl text-charcoal">Your cart is empty</p>
            <p className="text-sm text-charcoal/60">Add a Rati Shakti pack or a combo offer to get started.</p>
            <button type="button" onClick={shop} className="mt-2 h-12 rounded-full bg-forest px-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-brand-dark">
              Shop products
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-sandstone overflow-y-auto px-6">
              {items.map((l) => (
                <li key={l.key} className="flex gap-4 py-5">
                  <span className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-sand p-1.5">
                    <PackImage src={l.image} alt="" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {l.kind === "offer" && <p className="label text-[9px] text-gold-dark">Combo offer</p>}
                        <p className="font-display text-lg leading-snug text-charcoal">{l.name}</p>
                        {l.sub && <p className="text-xs text-charcoal/50">{l.sub}</p>}
                      </div>
                      <button type="button" onClick={() => remove(l.key)} className="mt-1 text-charcoal/40 hover:text-red-700" aria-label={`Remove ${l.name}`}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <Qty value={l.qty} onChange={(q) => setQty(l.key, q)} label={l.name} />
                      <span className="font-semibold tabular-nums text-charcoal">{inr(l.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-sandstone bg-paper px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between text-charcoal/70">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{inr(totals.subtotal)}</dd>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <dt>
                    GST ({store.gstRate}%{totals.included ? ", included" : ""})
                  </dt>
                  <dd className="tabular-nums">{totals.included ? "" : "+ "}{inr(totals.gst)}</dd>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <dt>Delivery</dt>
                  <dd>Confirmed on WhatsApp</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-sandstone pt-3">
                  <dt className="font-semibold text-charcoal">Total</dt>
                  <dd className="font-display text-2xl font-medium tabular-nums text-charcoal">{inr(totals.total)}</dd>
                </div>
              </dl>
              <a
                href={orderUrl(items, totals)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1F7A4D] text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#17633e]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
                </svg>
                Place order on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-charcoal/50">{store.checkoutNote}</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
