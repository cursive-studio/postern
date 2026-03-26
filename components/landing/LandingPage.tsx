import { ArchRevealOverlay } from "./ArchRevealOverlay";
import { FullBleedBackground } from "./FullBleedBackground";
import { HeroContent } from "./HeroContent";
import { MobileHeroArch } from "./MobileHeroArch";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function LandingPage() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white">
      {/* Desktop: full-bleed pan + arch mask overlay */}
      <div className="absolute inset-0 z-0 hidden md:block">
        <FullBleedBackground />
        <ArchRevealOverlay />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col px-4 pt-3 sm:px-5 lg:px-4">
        <SiteHeader />
        <MobileHeroArch />
        <main className="flex flex-1 flex-col justify-start pt-8 pb-10 md:justify-center md:py-12">
          <section id="learn-more" aria-labelledby="hero-heading">
            <HeroContent />
          </section>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
