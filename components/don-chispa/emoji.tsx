"use client";

import { useEffect, useRef } from "react";
import { img } from "./data";

/*
  A 3D emoji beside a photo caption. It makes one full turn as you scroll it from the bottom of the
  screen to the top, and faces you in the middle. The turn is 48 pictures rendered from a real 3D model.
*/
export type Mood = "yum" | "laugh" | "zip" | "love";
const COLS = 8;
const ROWS = 6;
const TURN = COLS * ROWS;

export function Emoji({ mood }: { mood: Mood }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const photo = el?.closest("figure");
    if (!el || !photo) return;
    let raf = 0;
    let shown = -1;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.52;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - mid) / (window.innerHeight * 0.42)));
      /* turns a little slower around the middle, so the face stays readable */
      const turn = -(0.72 * p + 0.28 * p * p * p) / 2;
      const f = ((Math.round(turn * TURN) % TURN) + TURN) % TURN;
      if (f === shown) return;
      shown = f;
      el.style.backgroundPosition = `${((f % COLS) / (COLS - 1)) * 100}% ${(Math.floor(f / COLS) / (ROWS - 1)) * 100}%`;
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const eye = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.style.backgroundImage = `url(${img(`emoji-${mood}`)})`;
          window.addEventListener("scroll", ask, { passive: true });
          window.addEventListener("resize", ask);
          ask();
        } else {
          window.removeEventListener("scroll", ask);
          window.removeEventListener("resize", ask);
        }
      },
      { rootMargin: "400px 0px" },
    );
    eye.observe(photo);
    return () => {
      eye.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [mood]);

  return <span ref={ref} className="dc-emoji" aria-hidden />;
}
