import { useEffect, useRef, useState } from "react";
import { Minus, Plus, ShoppingBag, Stethoscope, X, Zap } from "lucide-react";
import { gsap, prefersReducedMotion, useGsap } from "../../lib/motion";
import { useCart } from "../../lib/cart";
import { doctorConsultUrl } from "../../lib/whatsapp";
import { coverImage, fullName, products, productVars } from "../../data/products";
import PackImage from "../store/PackImage";
import Price from "../store/Price";
import { doctor, site } from "../../data/site";

export default function ProductDialog({ product: initial, onClose }) {
  const closeBtn = useRef(null);
  const [product, setProduct] = useState(initial);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("Description");
  const { add } = useCart();

  const root = useGsap(() => {
    if (prefersReducedMotion()) return;
    gsap
      .timeline()
      .from("[data-dlg-backdrop]", { opacity: 0, duration: 0.5, ease: "power2.out" })
      .from("[data-dlg-sheet]", { yPercent: 10, opacity: 0, duration: 0.9 }, 0.05);
  });

  useEffect(() => {
    window.lenis?.stop();
    const opener = document.activeElement;
    const dialog = root.current;
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const nodes = dialog.querySelectorAll("button, a[href]");
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.lenis?.start();
      opener?.focus?.();
    };
  }, [onClose, root]);

  // Tabs with no content are left out.
  const tabs = [
    ["Description", product.description],
    ["Ingredients", product.ingredients.length ? product.ingredients : null],
    ["How to use", product.directions],
  ].filter(([, v]) => v);
  const current = tabs.find(([k]) => k === tab) || tabs[0];
  const siblings = products.filter((p) => p.name === product.name);

  const addToCart = (openDrawer) => {
    add(product.id, qty, { openDrawer });
    if (openDrawer) onClose();
  };

  return (
    <div
      ref={root}
      style={productVars(product)}
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dlg-title"
    >
      <div data-dlg-backdrop className="absolute inset-0 bg-forest/70 backdrop-blur-md" onClick={onClose} />
      <div
        data-dlg-sheet
        data-lenis-prevent
        className="relative grid max-h-[92svh] w-full max-w-6xl overflow-y-auto rounded-t-[32px] bg-ivory text-charcoal sm:rounded-[32px] lg:grid-cols-2"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 bg-paper/80 text-charcoal backdrop-blur transition-colors hover:bg-charcoal hover:text-ivory"
        >
          <X size={18} />
          <span className="sr-only">Close</span>
        </button>

        <div className="relative flex flex-col bg-[var(--p-tint)] p-6 transition-colors duration-700 sm:p-10">
          {product.badge && (
            <span className="absolute left-6 top-6 z-10 rounded-full bg-[var(--p-deep)] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[color:var(--p-accent)]">
              {product.badge}
            </span>
          )}
          <div className="mx-auto aspect-square w-full max-w-[480px] bg-[var(--p-tint)]">
            <PackImage key={product.id} src={coverImage(product)} alt={fullName(product)} eager className="animate-[fade-up_0.7s_cubic-bezier(0.22,1,0.36,1)]" />
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-10">
          <div>
            <p className="label text-[color:var(--p-deep)]">
              {[product.category, product.size].filter(Boolean).join(" · ")}
            </p>
            <h2 id="dlg-title" className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              {product.name}
            </h2>
            {product.variant && <p className="mt-1 text-charcoal/55">{product.variant}</p>}
            <p className="mt-3 text-sm font-medium tracking-wide text-gold-dark">{product.tagline}</p>
          </div>

          <Price price={product.price} mrp={product.mrp} size="lg" />

          {siblings.length > 1 && (
            <div>
              <p className="label text-charcoal/50">Pack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {siblings.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProduct(p)}
                    aria-pressed={p.id === product.id}
                    className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-4 text-xs transition-colors ${
                      p.id === product.id ? "border-charcoal bg-paper" : "border-charcoal/15 text-charcoal/70 hover:border-charcoal/40"
                    }`}
                  >
                    <span className="h-9 w-9 overflow-hidden rounded-full p-0.5" style={{ backgroundColor: p.theme.tint }}>
                      <PackImage src={coverImage(p)} />
                    </span>
                    {p.variant}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex h-12 items-center rounded-full border border-charcoal/20 bg-paper" role="group" aria-label="Quantity">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-11 place-items-center" aria-label="Decrease quantity">
                <Minus size={14} />
              </button>
              <span className="w-8 text-center font-semibold tabular-nums">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-12 w-11 place-items-center" aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => addToCart(false)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[color:var(--p-deep)] px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--p-deep)] transition-colors hover:bg-[var(--p-deep)] hover:text-ivory"
            >
              <ShoppingBag size={15} /> Add to cart
            </button>
            <button
              type="button"
              onClick={() => addToCart(true)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--p-deep)] px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-[filter] hover:brightness-125"
            >
              <Zap size={15} /> Buy now
            </button>
          </div>

          <a
            href={doctorConsultUrl(fullName(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-sandstone bg-paper p-4 text-sm transition-colors hover:border-brand/50"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-gold-dark">
              <Stethoscope size={17} />
            </span>
            <span>
              <span className="block font-semibold text-charcoal">Not sure? Ask our {doctor.title}</span>
              <span className="text-charcoal/60">On WhatsApp{doctor.free ? ", free of charge" : ""}.</span>
            </span>
          </a>

          {tabs.length > 0 && (
            <div>
              <div className="flex gap-6 border-b border-sandstone" role="tablist">
                {tabs.map(([k]) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={current[0] === k}
                    onClick={() => setTab(k)}
                    className={`-mb-px border-b-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      current[0] === k ? "border-[color:var(--p-deep)] text-charcoal" : "border-transparent text-charcoal/45 hover:text-charcoal"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <div className="pt-4 text-[14.5px] leading-relaxed text-charcoal/75" role="tabpanel">
                {Array.isArray(current[1]) ? (
                  <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    {current[1].map((i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                        {i}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{current[1]}</p>
                )}
              </div>
            </div>
          )}

          <p className="text-xs leading-relaxed text-charcoal/45">{site.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
