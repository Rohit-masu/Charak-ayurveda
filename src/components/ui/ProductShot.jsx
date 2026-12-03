// A transparent pack cut-out standing on a soft floor shadow. The image is always contained, never
// cropped, so the packaging stays whole at every size. The parent sets the box size and backdrop.
export default function ProductShot({ src, alt, className = "", imgClassName = "", eager = false, shadow = true }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {shadow && (
        <span
          aria-hidden="true"
          className="absolute bottom-[6%] left-1/2 h-[7%] w-[72%] -translate-x-1/2 rounded-[50%] bg-charcoal/20 blur-2xl"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable="false"
        className={`relative max-h-full max-w-full object-contain drop-shadow-[0_24px_28px_rgba(22,33,27,0.18)] ${imgClassName}`}
      />
    </div>
  );
}
