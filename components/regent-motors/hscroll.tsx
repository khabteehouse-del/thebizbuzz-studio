"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/* Pinned horizontal strip on desktop (scroll down moves cards sideways).
   The pin lasts longer than the strip is wide (SLOW), holds still at both ends
   (HOLD) so the first and last card are fully on screen, and the movement is
   eased so it glides instead of jumping. On phones it is a normal swipe row. */
const SLOW = 1.4;
const HOLD = 0.05;
const EASE = 0.12;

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
    let target = 0;
    let shown = 0;
    let raf = 0;

    const paint = () => {
      t.style.transform = `translate3d(${(-dist * shown).toFixed(1)}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${shown.toFixed(3)})`;
    };
    const tick = () => {
      shown += (target - shown) * EASE;
      if (Math.abs(target - shown) < 0.0004) shown = target;
      paint();
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const update = () => {
      if (!mq.matches || reduce) return;
      const r = w.getBoundingClientRect();
      const span = w.offsetHeight - window.innerHeight;
      const raw = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      target = Math.min(1, Math.max(0, (raw - HOLD) / (1 - 2 * HOLD)));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const measure = () => {
      if (!mq.matches || reduce) {
        w.style.height = "";
        t.style.transform = "";
        return;
      }
      const vw = document.documentElement.clientWidth;
      dist = Math.max(0, Math.ceil(Math.max(t.scrollWidth, t.getBoundingClientRect().width) - vw) + 8);
      const travel = dist * SLOW;
      w.style.height = `${Math.round(window.innerHeight + travel / (1 - 2 * HOLD))}px`;
      update();
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    window.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    document.fonts?.ready.then(measure);
    const late = window.setTimeout(measure, 1200);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      window.removeEventListener("scroll", update);
      window.clearTimeout(late);
      cancelAnimationFrame(raf);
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
