// A real pack photo on a white studio backdrop. `mix-blend-multiply` drops the white into whatever tint the parent
// paints, so the pack reads like a cut-out on any light background. Never place it on a dark background.
export default function PackImage({ src, alt = "", className = "", eager = false }) {
  return (
    <img
      src={src}
      alt={alt}
      width="1200"
      height="1200"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable="false"
      className={`h-full w-full object-contain mix-blend-multiply ${className}`}
    />
  );
}
