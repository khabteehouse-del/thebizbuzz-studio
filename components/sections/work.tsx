import { projects } from "@/data/projects";
import { Reveal } from "@/components/shared/reveal";
import { LineReveal } from "@/components/shared/line-reveal";
import { WorkConsole } from "@/components/sections/work-console";
import { demos } from "@/data/demos";

/* The home page shows the lead three of each kind. Everything else lives on /work. */
const HOME_COUNT = 3;

export function Work() {
  return (
    <section id="work" className="bg-ink py-14 md:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-label">Selected work</p>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-5xl">
            <LineReveal text="Websites and AI tools we built and shipped" />
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Pick a project to open it. Each one shows what it does and what
            it measured, and the live ones are open for you to judge.
          </p>
        </Reveal>

        <div className="mt-8 md:mt-10">
          <WorkConsole items={projects.slice(0, HOME_COUNT)} demos={demos.slice(0, HOME_COUNT)} totalWork={projects.length} totalDemos={demos.length} />
        </div>
      </div>
    </section>
  );
}
