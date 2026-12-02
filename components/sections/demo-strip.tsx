import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { LineReveal } from "@/components/shared/line-reveal";
import { Button } from "@/components/shared/button";
import { GatherIn } from "@/components/shared/fly-in";
import { demos } from "@/data/demos";

/*
  Home page strip: three of the strongest demo sites, one tap from the visitor,
  so they do not have to find the Demos tab inside Work first.
*/
const PICKS = ["apx", "regent-motors", "alder-ash"];

export function DemoStrip() {
  const picks = PICKS.map((id) => demos.find((d) => d.id === id)).filter(
    (d): d is (typeof demos)[number] => Boolean(d),
  );
  if (picks.length === 0) return null;

  return (
    <section id="demo-sites" className="bg-ink py-20 md:py-32">
      <div className="shell">
        <Reveal>
          <p className="section-label">Live demo sites</p>
          <h2 className="mt-7 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-paper sm:text-4xl md:text-6xl">
            <LineReveal text="See what your website could look like" />
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Full working sites we designed for a gym, a car dealership and a restaurant. Open one on your phone,
            scroll it, then tell us what you want yours to do.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-3">
          {picks.map((d, i) => (
            <GatherIn key={d.id} index={i === 0 ? 0 : 1} className="h-full">
              <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-line bg-paper/[0.03] transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:border-paper/25 [@media(hover:hover)]:group-hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
                  <Image
                    src={d.image}
                    alt={`${d.name} demo website`}
                    fill
                    sizes="(min-width: 768px) 30vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink transition-transform duration-500 [@media(hover:hover)]:group-hover:translate-x-1">
                    Open demo
                    <span aria-hidden>→</span>
                  </span>
                </div>
                <h3 className="mt-4 px-1 font-display text-2xl font-medium tracking-[-0.03em] text-paper">{d.name}</h3>
                <p className="mt-1 px-1 text-sm text-paper/60">{d.category}</p>
              </a>
            </GatherIn>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex justify-center md:mt-16">
            <Button href="/work#demos" size="lg">
              See all {demos.length} demos
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
