import Image from "next/image";
import { Badge3D } from "@/components/shared/badge-3d";
import { Reveal } from "@/components/shared/reveal";
import { LineReveal } from "@/components/shared/line-reveal";
import { Button } from "@/components/shared/button";
import { demos } from "@/data/demos";

/*
  Home page strip: one large featured demo, then four more, one tap from the visitor,
  so they do not have to find the Demos tab inside Work first.
*/
const PICKS = ["don-chispa", "blaze", "glossworks", "apx", "regent-motors"];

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
            Full working sites we designed for a street food cart, a pressure washing company, a car detailer, a gym and a car dealership. Open one on your phone and scroll it.
            Every design here is ready to be built for your business, with your name, photos and services.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-2">
          {picks.map((d, i) => (
            <div key={d.id} className={`h-full ${i === 0 ? "md:col-span-2" : ""}`}>
              <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
                <div className={`relative aspect-[16/11] ${i === 0 ? "md:aspect-[2.2/1]" : ""} overflow-hidden rounded-xl border border-line bg-paper/[0.03] transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:border-paper/25 [@media(hover:hover)]:group-hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]`}>
                  <Image
                    src={d.image}
                    unoptimized={d.raw}
                    alt={`${d.name} demo website`}
                    fill
                    sizes="(min-width: 768px) 46vw, 92vw"
                    className={`object-cover ${i === 0 ? "object-[50%_20%]" : ""} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.05]`}
                  />
                  {d.featured || d.badge ? (
                    <Badge3D label={d.featured ?? d.badge ?? ""} className="left-3 top-3" />
                  ) : null}
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink transition-transform duration-500 [@media(hover:hover)]:group-hover:translate-x-1">
                    Open demo
                    <span aria-hidden>→</span>
                  </span>
                </div>
                <h3 className="mt-4 px-1 font-display text-2xl font-medium tracking-[-0.03em] text-paper">{d.name}</h3>
                <p className="mt-1 px-1 text-sm text-paper/60">{d.category}</p>
                <p className="mt-3 line-clamp-2 px-1 text-sm leading-relaxed text-paper/70">{d.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-2 px-1">
                  {d.tags.slice(0, 3).map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-[0.6875rem] uppercase tracking-[0.1em] text-paper/60">
                      {t}
                    </li>
                  ))}
                </ul>
              </a>
            </div>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex justify-center md:mt-16">
            <Button href="/demos" size="lg">
              See all {demos.length} demos
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
