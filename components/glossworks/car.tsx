"use client";

import { useEffect, useRef } from "react";

const label: Record<string, string> = {
  front: "Front end",
  wheel: "Wheels and brakes",
  rear: "Rear and tail",
  side: "Side profile",
};

/*
  The finished car stays docked on the right while the page scrolls on the left.
  It shows on every section marked data-gw-car and slides to a new angle as each section
  reaches the middle of the screen. Full width sections (price check, slider, booking) hide it.
*/
export function GwCar() {
  const box = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-gw-car]"));
    const live = new Set<HTMLElement>();

    const apply = () => {
      let hit: HTMLElement | null = null;
      for (const s of secs) if (live.has(s)) hit = s;
      if (!hit) {
        el.dataset.on = "0";
        return;
      }
      const pose = hit.dataset.gwCar || "front";
      el.dataset.pose = pose;
      el.dataset.on = "1";
      if (tag.current) tag.current.textContent = label[pose] || "";
    };

    const io = new IntersectionObserver(
      (list) => {
        for (const e of list) {
          if (e.isIntersecting) live.add(e.target as HTMLElement);
          else live.delete(e.target as HTMLElement);
        }
        apply();
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="gw-car" data-on="0" data-pose="front" aria-hidden>
      <div className="gw-car-img" />
      <i className="gw-car-shine" />
      <span ref={tag} className="gw-car-tag" />
    </div>
  );
}
