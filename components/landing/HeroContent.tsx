export function HeroContent() {
  return (
    <div className="flex flex-1 flex-col items-stretch gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
      {/* Spacer for desktop arch column */}
      <div
        className="hidden lg:block lg:max-w-[30vw] lg:min-h-[min(70vh,680px)]"
        aria-hidden
      />
      <div className="mx-auto w-full max-w-[349px] lg:mx-0 lg:max-w-[50vw] lg:justify-self-start">
        <h1
          id="hero-heading"
          className="text-2xl font-normal leading-[1.4] tracking-tight text-white mix-blend-hard-light lg:text-[clamp(2rem,5vw,4rem)] lg:leading-[1.15]"
        >
          We create <em className="italic">experiences</em> that respect human{" "}
          <span className="underline decoration-white underline-offset-[0.12em]">
            connection
          </span>{" "}
          and{" "}
          <span className="underline decoration-white underline-offset-[0.12em]">
            culture
          </span>{" "}
          in a post AI world.
        </h1>
        <p className="mt-8 text-center lg:mt-10">
          <a
            href="#learn-more"
            className="inline-flex h-[53px] w-full md:max-w-[263px] items-center justify-center hover:rounded-t-4xl bg-[#ffe76f] px-6 text-center text-base font-normal uppercase tracking-wide text-black transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffe76f] lg:min-h-12 lg:min-w-48 lg:px-8 lg:text-xl lg:font-semibold"
          >
            Learn More
          </a>
        </p>
      </div>
    </div>
  );
}
