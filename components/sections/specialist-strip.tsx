import { SpecialistCard } from "@/components/sections/specialist-card";
import { Reveal } from "@/components/shared/reveal";

/* The standby specialist network call stays on the main page. Plain heading
   with no background, the card below it keeps its own look. */
export function SpecialistStrip() {
  return (
    <section id="specialists" className="relative py-14 md:py-20">
      <div className="shell">
        <Reveal>
          <p className="section-label">Working with us</p>
          <h2 className="mt-4 max-w-3xl font-display text-2xl font-medium leading-[1.12] tracking-[-0.02em] text-paper sm:text-3xl md:text-4xl">
            Got a skill we do not have in house?
          </h2>
        </Reveal>
        <div className="mt-7 grid gap-x-12 gap-y-7 md:grid-cols-2">
          <SpecialistCard index={0} />
        </div>
      </div>
    </section>
  );
}
