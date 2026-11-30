"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "motion/react";
import { brand } from "./data";
import { Btn } from "./ui";

export function Shell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [hide, setHide] = useState(false);
  const [bar, setBar] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const showAll = () => items.forEach((n) => n.classList.add("is-in"));
    let io: IntersectionObserver | null = null;
    let timer = 0;

    /* Content is visible in the server HTML. JS arms the hidden state after mount,
       and a timer forces everything visible if the observer never fires. */
    if (reduce || typeof IntersectionObserver === "undefined") {
      showAll();
    } else {
      el.dataset.js = "1";
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      items.forEach((n) => io!.observe(n));
      timer = window.setTimeout(showAll, 4000);
    }

    let lenis: Lenis | null = null;
    let frame = 0;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9 });
      const raf = (t: number) => {
        lenis?.raf(t);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    const onAnchor = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      ev.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 8;
      if (lenis) lenis.scrollTo(y, { duration: 1.6 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    };
    document.addEventListener("click", onAnchor);

    /* Soft light that follows the pointer inside cards (no button movement). */
    const onMove = (ev: PointerEvent) => {
      const c = (ev.target as HTMLElement).closest<HTMLElement>(".aa-card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      c.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove, { passive: true });

    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHide(y > last && y > 240);
      setBar(y > window.innerHeight * 0.7);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchor);
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={root} className="aa" id="top">
      <div className="aa-grain" aria-hidden />
      <motion.div className="aa-progress" style={{ scaleX: progress }} />

      <header className={`aa-head${hide ? " hide" : ""}`}>
        <div className="bar">
          <div className="aa-left">
            <a href="/work#demos" className="aa-back" aria-label="Back to BizBuzz demos">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span>BizBuzz</span>
            </a>
            <a href="#top" className="aa-logo" aria-label={`${brand.name}, home`}>
              {brand.name}
            </a>
          </div>
          <nav className="aa-nav" aria-label="Sections">
            <a href="#menu">Menu</a>
            <a href="#special">Chef&apos;s special</a>
            <a href="#chef">The chef</a>
            <a href="#space">The room</a>
            <a href="#visit">Visit</a>
          </nav>
          <Btn label="Reserve" href="#reserve" size="sm" />
        </div>
      </header>

      {children}

      <div className={`aa-bar${bar ? " show" : ""}`}>
        <Btn label="Reserve" href="#reserve" />
        <Btn label="Call" href={brand.phoneHref} variant="ghost" />
      </div>
    </div>
  );
}
