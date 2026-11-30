import { projects } from "@/data/projects";
import { Reveal } from "@/components/shared/reveal";
import { LineReveal } from "@/components/shared/line-reveal";
import { Button } from "@/components/shared/button";
import { demos } from "@/data/demos";
import { WorkSwitch } from "@/components/sections/work-switch";

/* The home page shows the lead four. Everything else lives on /work. */
const HOME_COUNT = 4;

export function Work() {
  return (
    <section id="work" className="bg-ink py-20 md:py-36">
      <div className="shell">
        <Reveal>
          <p className="section-label">Selected work</p>
          <h2 className="mt-7 max-w-2xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-6xl">
            <LineReveal text="Websites and AI tools we built and shipped" />
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Websites and AI tools, each with what it does and what it
            measured. Point at a tile for the detail, open the live ones and
            judge the engineering before we speak. The Demo designs tab shows what
            we can build for your trade.
          </p>
        </Reveal>

        <div className="mt-14 md:mt-20">
          <WorkSwitch items={projects.slice(0, HOME_COUNT)} demos={demos} />
        </div>

        <Reveal>
          <div className="mt-14 flex justify-center md:mt-20">
            <Button href="/work" size="lg">
              See all work
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
