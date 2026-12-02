import { SpecialistCard } from "@/components/sections/specialist-card";
import { Reveal } from "@/components/shared/reveal";

/* The standby specialist network call stays on the main page, now that the
   team has its own page. */
export function SpecialistStrip() {
  return (
    <section id="specialists" className="relative bg-ocean py-14 md:py-20">
      <div className="shell">
        <Reveal>
          <p className="section-label">Working with us</p>
        </Reveal>
        <div className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
          <SpecialistCard index={0} />
        </div>
      </div>
    </section>
  );
}
