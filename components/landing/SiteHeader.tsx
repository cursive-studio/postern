import Link from "next/link";
import { Handjet } from "next/font/google";

const handjet = Handjet({
  subsets: ["latin"],
  weight: "900",
});

export function SiteHeader() {
  return (
    <header className="relative z-10 flex w-full items-start justify-between px-0 pt-1 sm:px-0 sm:pt-2 md:px-6 md:pt-5 lg:px-16">
      <div
        className={`${handjet.className} text-[19px] uppercase tracking-[0.03em] text-white md:text-[clamp(1.25rem,2vw,1.875rem)]`}
      >
        <Link
          href="/"
          className="text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Postern
        </Link>
      </div>
      <nav aria-label="Primary">
        <button
          type="button"
          className="cursor-pointer border-0 bg-transparent p-0 font-sans text-sm uppercase tracking-[-0.05em] text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:tracking-[-0.04em]"
        >
          menu
        </button>
      </nav>
    </header>
  );
}
