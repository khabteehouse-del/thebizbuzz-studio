"use client";

import { useEffect, useState } from "react";

/* Showroom arrivals board: one line flips like a departures display. */
export function ArrivalsBoard({ items }: { items: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % items.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, [items.length]);

  return (
    <div className="rm-board" role="group" aria-label="Services">
      <span className="lab">Now showing</span>
      <span className="flip" aria-live="off">
        <b key={i}>{items[i]}</b>
      </span>
      <span className="ct">
        {String(i + 1).padStart(2, "0")}
        <i>/{String(items.length).padStart(2, "0")}</i>
      </span>
    </div>
  );
}
