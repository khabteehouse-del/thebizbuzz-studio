import { SpecialistCard } from "@/components/sections/specialist-card";
import { HeroBanner } from "@/components/shared/hero-banner";
import { Reveal } from "@/components/shared/reveal";

/* The standby specialist network call stays on the main page. A picture
   banner with slow movement lifts it, the card sits on top of it. */
export function SpecialistStrip() {
  return (
    <section id="specialists" className="relative py-14 md:py-24">
      <div className="shell">
        <HeroBanner src="/images/banners/banner-2.jpg" shade="full">
          <div className="px-5 py-10 sm:px-10 md:px-14 md:py-16">
            <Reveal>
              <p className="section-label">Working with us</p>
              <h2 className="mt-4 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-paper sm:text-4xl md:text-6xl">
                Got a skill we do not have in house?
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-x-12 gap-y-7 md:mt-12 md:grid-cols-2">
              <SpecialistCard index={0} />
            </div>
          </div>
        </HeroBanner>
      </div>
    </section>
  );
}
