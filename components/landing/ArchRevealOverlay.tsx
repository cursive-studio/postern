/**
 * Solid layer that hides the full-bleed photo everywhere except the arch-shaped window.
 * Uses a static SVG mask (more reliable than data-URI masks across browsers).
 */
export function ArchRevealOverlay() {
  const mask = "url(/arch-mask.svg)";
  return (
    <div
      aria-hidden
      className="arch-reveal-overlay pointer-events-none absolute inset-0 z-1 bg-black"
      style={{
        maskImage: mask,
        WebkitMaskImage: mask,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
