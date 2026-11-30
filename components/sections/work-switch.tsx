"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Demo } from "@/data/demos";
import { WorkTiles } from "@/components/sections/work-tiles";

/*
  Work section switch: "Delivered" is real client and own-product work,
  "Demos" is concept sites that show what we can build for a trade.
  Both are always in the page HTML (the inactive one is only hidden),
  so nothing is lost to search. A #demos link opens the Demos tab.
*/
export function WorkSwitch({ items, demos }: { items: Project[]; demos: Demo[] }) {
  const [tab, setTab] = useState<"work" | "demos">("work");

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#demos") setTab("demos");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const pill = (on: boolean) =>
    `rounded-full px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
      on ? "bg-paper text-ink" : "text-paper/65 hover:text-paper"
    }`;

  return (
    <div id="demos">
      <div
        role="tablist"
        aria-label="Work type"
        className="mx-auto mb-12 flex w-fit items-center gap-1 rounded-full border border-line bg-paper/[0.03] p-1 md:mb-16"
      >
        <button role="tab" aria-selected={tab === "work"} className={pill(tab === "work")} onClick={() => setTab("work")}>
          Delivered work
        </button>
        <button role="tab" aria-selected={tab === "demos"} className={pill(tab === "demos")} onClick={() => setTab("demos")}>
          Demo designs <span className="ml-1 opacity-60">{demos.length}</span>
        </button>
      </div>

      <div hidden={tab !== "work"}>
        <WorkTiles items={items} />
      </div>

      <div hidden={tab !== "demos"}>
        <p className="mx-auto mb-10 max-w-xl text-center text-sm leading-relaxed text-muted">
          Concept sites we built to show what your trade can look like online.
          Names and details are fictional. Open one, scroll it on your phone,
          then tell us what you want ours to do for you.
        </p>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {demos.map((d) => (
            <a key={d.id} href={d.href} target="_blank" rel="noopener noreferrer" className="group block">
              <header className="mb-3 px-1 md:mb-4">
                <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-paper md:text-3xl">{d.name}</h3>
                <p className="mt-1.5 text-sm text-paper/60">{d.blurb}</p>
              </header>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-paper/[0.03] transition-[border-color,transform] duration-500 [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:border-paper/25 md:aspect-[16/9]">
                <Image
                  src={d.image}
                  alt={`${d.name} demo website`}
                  fill
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:scale-[1.05]"
                />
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
          ))}
        </div>
      </div>
    </div>
  );
}
