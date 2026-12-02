"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/* Pinned horizontal strip on desktop (scroll down moves cars sideways).
   On phones it is a normal swipeable row. */
export function HScroll({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t) return;
    const mq = window.matchMedia("(min-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dist = 0;

    const update = () => {
      if (!mq.matches || reduce) return;
      const r = w.getBoundingClientRect();
      const span = w.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      t.style.transform = `translate3d(${(-dist * p).toFixed(1)}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`;
    };
    const measure = () => {
      if (!mq.matches || reduce) {
        w.style.height = "";
        t.style.transform = "";
        return;
      }
      const vw = document.documentElement.clientWidth;
      dist = Math.max(0, Math.ceil(t.getBoundingClientRect().width - vw) + 8);
      w.style.height = `${window.innerHeight + dist}px`;
      update();
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure);
    const late = window.setTimeout(measure, 1200);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      window.clearTimeout(late);
      window.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="rm-hs" ref={wrap}>
      <div className="rm-hs-stick">
        <div className="rm-hs-track" ref={track}>{children}</div>
        <div className="rm-hs-prog" aria-hidden><span ref={bar} /></div>
      </div>
    </div>
  );
}
