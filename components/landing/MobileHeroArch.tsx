import Image from "next/image";

/**
 * Mobile-only (Figma iPhone frame): photo in a rounded-top arch, no full-bleed mask.
 * Matches arch proportions ~402×476 with large top radii.
 */
export function MobileHeroArch() {
  return (
    <div className="relative z-10 w-full px-3 pt-2 md:hidden">
      <div
        className="relative mx-auto aspect-402/476 w-full max-w-[402px] overflow-hidden rounded-t-[min(250px,48vw)]"
        aria-hidden
      >
        <Image
          src="/bg2.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-50"
        />
      </div>
    </div>
  );
}
