"use client";

import { useEffect } from "react";

/* Adds a gentle reveal as sections scroll into view. Plays for every visitor. */
export function BzMotion() {
  useEffect(() => {
    const root = document.querySelector(".bz-root");
    if (!root) return;
    root.classList.add("bz-js");
    const items = Array.from(root.querySelectorAll<HTMLElement>(".bz-reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("bz-in");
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
