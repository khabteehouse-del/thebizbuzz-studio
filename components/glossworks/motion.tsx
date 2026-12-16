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
    return () => io.disconnect();
  }, []);
  return null;
}
