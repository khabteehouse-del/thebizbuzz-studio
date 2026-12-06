"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import type { Demo } from "@/data/demos";
import { WorkTiles } from "@/components/sections/work-tiles";
import { DemoTiles } from "@/components/sections/demo-tiles";
import { PhotoBanner } from "@/components/shared/photo-banner";

/*
  Work section switch: "Delivered work" is real client and own-product work,
  "Demo designs" is concept sites that show what we can build for a trade.
  Both are always in the page HTML (the inactive one is only hidden),
  so nothing is lost to search. A #demos link opens the Demo designs tab.
  The same demos also have their own page at /demos.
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

      <div hidden={tab !== "work"}>
        <WorkTiles items={items} />
      </div>

      <div hidden={tab !== "demos"}>
        <div className="mb-12 md:mb-16">
          <PhotoBanner
            heading="h2"
            priority={false}
            src="/images/banners/demos-banner.jpg"
            alt="Two women and a man pointing at a wall of glowing website designs"
            label="Demo designs"
            title="Concept sites built for your trade"
            text="Names and details are fictional. Open one, scroll it on your phone, then tell us what you want ours to do for you."
          />
        </div>
        <DemoTiles demos={demos} />
      </div>
    </div>
  );
}
