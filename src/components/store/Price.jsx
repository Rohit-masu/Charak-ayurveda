import { gstLabel, inr, percentOff } from "../../lib/price";

// Price with optional MRP strike-through and the GST note. `size` scales the main figure.
export default function Price({ price, mrp, size = "md", tone = "dark", className = "" }) {
  if (price == null) return <p className={`font-display text-xl ${className}`}>Price on request</p>;
  const off = percentOff(price, mrp);
  const big = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" }[size];
  const muted = tone === "dark" ? "text-charcoal/45" : "text-ivory/50";
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2.5 gap-y-1 ${className}`}>
      <span className={`font-display font-medium ${big}`}>{inr(price)}</span>
      {off > 0 && <span className={`text-sm line-through ${muted}`}>{inr(mrp)}</span>}
      {off > 0 && <span className="text-xs font-semibold text-brand-dark">{off}% off</span>}
      <span className={`text-[11px] ${muted}`}>{gstLabel()}</span>
    </p>
  );
}
