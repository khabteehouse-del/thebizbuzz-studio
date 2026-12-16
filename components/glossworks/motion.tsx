"use client";

import { useEffect } from "react";

/* Adds a gentle reveal as sections scroll into view. Plays for every visitor. */
export function GwMotion() {
  useEffect(() => {
    const root = document.querySelector(".gw-root");
    if (!root) return;
    root.classList.add("gw-js");
    const items = Array.from(root.querySelectorAll<HTMLElement>(".gw-reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("gw-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((el) => io.observe(el));

    /* Scroll zoom: photos marked data-gw-zoom start zoomed in and settle as they reach the middle of the screen. */
    const zs = Array.from(root.querySelectorAll<HTMLElement>("[data-gw-zoom]"));
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of zs) {
        const r = el.getBoundingClientRect();
        const t = (vh - r.top) / (vh * 0.75 + r.height * 0.25);
        el.style.setProperty("--zp", Math.max(0, Math.min(1, t)).toFixed(3));
      }
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
