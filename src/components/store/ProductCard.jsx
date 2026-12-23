import { Eye, ShoppingBag } from "lucide-react";
import PackImage from "./PackImage";
import Price from "./Price";
import { useCart } from "../../lib/cart";
import { percentOff } from "../../lib/price";
import { coverImage, fullName, productVars } from "../../data/products";

// Store card used by the product grid. Colours come from the product's own theme (see productVars).
export default function ProductCard({ product, onOpen }) {
  const { add } = useCart();
  const off = percentOff(product.price, product.mrp);

  return (
    <article
      data-card
      style={productVars(product)}
      className="group/card relative flex h-full flex-col overflow-hidden rounded-[26px] border border-sandstone/80 bg-paper transition-[transform,box-shadow,border-color] duration-700 ease-lux hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_40px_60px_-40px_rgba(31,42,34,0.45)]"
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="relative block aspect-square overflow-hidden bg-[var(--p-tint)]"
        aria-label={`Quick view: ${fullName(product)}`}
      >
        {/* The tint sits on the scaled wrapper itself: a transform isolates blending, so the multiply needs it here. */}
        <span className="absolute inset-0 bg-[var(--p-tint)] p-3 transition-transform sm:p-5 duration-[1200ms] ease-lux group-hover/card:scale-[1.06]">
          <PackImage src={coverImage(product)} alt={fullName(product)} />
        </span>
        <span className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5 sm:left-4 sm:top-4">
          {off > 0 && <span className="rounded-full bg-[var(--p-deep)] px-3 py-1 text-[11px] font-semibold text-[color:var(--p-accent)]">{off}% off</span>}
          {product.badge && (
            <span className="rounded-full bg-paper/90 px-2.5 py-1 text-[9px] sm:px-3 sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[color:var(--p-deep)] shadow-sm">
              {product.badge}
            </span>
          )}
        </span>
        <span className="absolute inset-x-4 bottom-4 hidden translate-y-3 sm:flex items-center justify-center gap-2 rounded-full bg-paper/95 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal opacity-0 shadow-md backdrop-blur transition-all duration-500 ease-lux group-hover/card:translate-y-0 group-hover/card:opacity-100">
          <Eye size={14} /> Quick view
        </span>
      </button>

      <div className="flex flex-1 flex-col p-3.5 sm:p-6">
        <p className="label text-[8.5px] tracking-[0.2em] text-[color:var(--p-deep)] sm:text-[9.5px] sm:tracking-label">
          {[product.category, product.size].filter(Boolean).join(" · ")}
        </p>
        <h3 className="mt-2 font-display text-[1.1rem] leading-tight text-charcoal sm:text-[1.45rem]">
          <button type="button" onClick={() => onOpen(product)} className="text-left hover:underline hover:decoration-sandstone hover:underline-offset-4">
            {product.name}
          </button>
        </h3>
        {product.variant && <p className="mt-0.5 text-xs text-charcoal/55 sm:text-sm">{product.variant}</p>}
        <p className="mt-3 hidden text-xs font-medium tracking-wide text-gold-dark sm:block">{product.tagline}</p>

        <div className="mt-auto pt-4 sm:pt-5">
          <Price price={product.price} mrp={product.mrp} size="sm" className="text-charcoal sm:hidden" />
          <Price price={product.price} mrp={product.mrp} className="hidden text-charcoal sm:flex" />
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => add(product.id)}
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--p-deep)] text-[10px] font-semibold uppercase tracking-[0.14em] sm:mt-4 sm:h-12 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.2em] text-ivory transition-[filter,transform] duration-300 hover:brightness-125 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingBag size={15} />
            {product.inStock ? "Add to cart" : "Out of stock"}
          </button>
        </div>
      </div>
    </article>
  );
}
