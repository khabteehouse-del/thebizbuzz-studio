"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import type { Demo } from "@/data/demos";
import { WorkTiles } from "@/components/sections/work-tiles";
import { DemoTiles } from "@/components/sections/demo-tiles";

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

  /* The page tone follows the tab: Demos shifts the whole page to a warmer,
     creative colour (see .work-tone in globals.css). Cleared on leave. */
  useEffect(() => {
    const root = document.documentElement;
    if (tab === "demos") root.setAttribute("data-tone", "demos");
    else root.removeAttribute("data-tone");
    return () => root.removeAttribute("data-tone");
  }, [tab]);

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

      <div hidden={tab !== "work"} className="tab-pane">
        <WorkTiles items={items} />
      </div>

      <div hidden={tab !== "demos"} className="tab-pane">
        <div className="relative isolate mb-12 overflow-hidden rounded-3xl border border-line p-6 sm:p-10 md:mb-16 md:flex md:min-h-[26rem] md:items-center md:p-10">
          <Image
            src="/images/banners/demos-banner-mobile.jpg"
            alt="Two women and a man pointing at a wall of glowing website designs"
            fill
            sizes="100vw"
            className="-z-20 object-cover md:hidden"
          />
          <Image
            src="/images/banners/demos-banner.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1240px, 100vw"
            className="-z-20 hidden object-cover md:block"
          />
          {/* Dark fade on the left edge only, so the photo stays untinted */}
          <div
            className="absolute inset-y-0 left-0 -z-10 hidden w-[40%] bg-gradient-to-r from-[#060c1a]/90 via-[#060c1a]/50 to-transparent md:block"
            aria-hidden
          />
          <div className="relative max-md:rounded-2xl max-md:bg-[#060c1a]/65 max-md:p-4 md:max-w-[31%]">
            <p className="section-label">Demo designs</p>
            <h2 className="mt-5 font-display text-2xl font-medium leading-[1.1] tracking-[-0.03em] text-paper sm:text-3xl md:text-4xl">
              Concept sites built for your trade
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/75">
              Names and details are fictional. Open one, scroll it on your
              phone, then tell us what you want ours to do for you.
            </p>
          </div>
        </div>
        <DemoTiles demos={demos} />
      </div>
    </div>
  );
}
