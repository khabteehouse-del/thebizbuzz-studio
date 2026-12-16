"use client";

import { useEffect } from "react";

const TARGETS = [
  ".vd-sec .vd-wrap > *",
  ".vd-camp-head > *",
  ".vd-stats-grid > div",
  ".vd-fac",
  ".vd-trans > div",
  ".vd-steps li",
  ".vd-sch-grid article",
  ".vd-voice-grid figure",
  ".vd-why-photos .vd-ph",
  ".vd-camp-strip",
  ".vd-final-in > *",
  ".vd-vision .vd-wrap > *",
  ".vd-pillars article",
  ".vd-timeline li",
  ".vd-pg",
  ".vd-team-grid article",
  ".vd-res-grid article",
  ".vd-res-nums > div",
  ".vd-sch-rows article",
  ".vd-lead-grid > *",
  ".vd-news-grid article",
  ".vd-partners .vd-wrap > *",
  ".vd-adm-photos figure",
  ".vd-sch-photo",
].join(",");

/* Scroll reveal. Adds a class to the root, tags targets, and flips them on as they enter the screen. */
export function VdMotion() {
  useEffect(() => {
    const root = document.querySelector(".vd-root");
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>(TARGETS));
    els.forEach((el) => {
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : [el];
      el.style.setProperty("--i", String(Math.max(0, sibs.indexOf(el))));
      el.setAttribute("data-vd", "");
    });
    root.classList.add("vd-js");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vd-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
