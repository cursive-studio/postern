const TAGLINES = [
  "Protecting culture",
  "Elevating brands",
  "Engaging communities",
] as const;

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto w-full pb-2 pt-0 lg:px-4">
      {/* Mobile: infinite horizontal marquee (duplicate track = seamless loop) */}
      <div className="overflow-hidden md:hidden">
        <div className="footer-marquee-track">
          <ul className="flex shrink-0 list-none gap-16 whitespace-nowrap px-6 text-lg leading-snug text-white">
            {TAGLINES.map((label) => (
              <li key={label} className="shrink-0 uppercase text-xs">
                {label}
              </li>
            ))}
          </ul>
          <ul
            className="flex shrink-0 list-none gap-16 whitespace-nowrap px-6 text-lg leading-snug text-white"
            aria-hidden
          >
            {TAGLINES.map((label) => (
              <li key={`${label}-dup`} className="shrink-0 uppercase text-xs">
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Desktop: static 3-column row */}
      <ul className="hidden gap-6 px-6 text-lg leading-snug text-white sm:px-10 md:grid md:grid-cols-3 md:gap-4 lg:px-4">
        <li className="md:text-left">Protecting culture</li>
        <li className="md:text-center">Elevating brands</li>
        <li className="md:text-right">Engaging communities</li>
      </ul>
    </footer>
  );
}
