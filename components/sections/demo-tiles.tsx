"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Demo } from "@/data/demos";
import { TileTitle } from "@/components/shared/tile-title";

/*
  Demo tiles: same motion as the Delivered work tiles. Tiles stay still (no fly-in), names power on like an old tube TV and
  glow one at a time down the list (TileTitle), and the picture lifts with a
  soft shadow on hover.
*/
export function DemoTiles({ demos }: { demos: Demo[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(-1);

  useEffect(() => {
    if (false) return;
    const grid = gridRef.current;
    if (!grid || demos.length === 0) return;

    let timer = 0;
    let n = -1;
    const tick = () => {
      if (document.hidden) return;
      n = (n + 1) % demos.length;
      setLit(n);
    };
    const start = () => {
      if (!timer) {
        tick();
        timer = window.setInterval(tick, 2600);
      }
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
      setLit(-1);
    };

    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => (entries.some((e) => e.isIntersecting) ? start() : stop()),
        { threshold: 0.1 }
      );
      observer.observe(grid);
    } catch {
      start();
    }
    return () => {
      observer?.disconnect();
      window.clearInterval(timer);
    };
  }, [demos.length]);

  return (
    <div className="-mx-3 px-3 [overflow-x:clip]">
      <div ref={gridRef} className="grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {demos.map((d, index) => (
          <div key={d.id} className={`h-full ${d.featured ? "md:col-span-2" : ""}`}>
            <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
              <header className="mb-3 px-1 md:mb-4 md:min-h-[6.75rem]">
                <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-paper md:text-3xl">
                  <TileTitle text={d.name} lit={lit === index} delay={(index % 2) * 220} />
                </h3>
                <p className="mt-1.5 text-sm text-paper/60">{d.blurb}</p>
              </header>
              <div className={`relative aspect-[16/10] ${d.featured ? "md:!aspect-[2.2/1]" : ""} overflow-hidden rounded-xl border border-line bg-paper/[0.03] transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:border-paper/25 [@media(hover:hover)]:group-hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] md:aspect-[16/9]`}>
                <Image
                  src={d.image}
                  unoptimized={d.raw}
                  alt={`${d.name} demo website`}
                  fill
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className={`object-cover ${d.featured ? "object-[50%_20%]" : ""} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.05]`}
                />
                {d.featured ? (
                  <span className="absolute left-3 top-3 rounded-full bg-[#18d4e8] px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#101417] shadow-[0_6px_20px_-6px_rgba(24,212,232,0.8)]">
                    {d.featured}
                  </span>
                ) : null}
                <span className="absolute right-3 top-3 rounded-full bg-[rgba(10,14,26,0.72)] px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-paper/85 shadow-[inset_0_0_0_1px_rgba(245,248,255,0.25)] backdrop-blur-md">
                  Demo concept
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink transition-transform duration-500 [@media(hover:hover)]:group-hover:translate-x-1">
                  Open demo
                  <span aria-hidden>→</span>
                </span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5 px-1">
                <li className="rounded-full border border-line px-2.5 py-0.5 text-[0.6875rem] text-paper/60">{d.category}</li>
                {d.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-[0.6875rem] text-paper/60">{t}</li>
                ))}
              </ul>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
