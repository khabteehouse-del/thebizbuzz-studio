"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "motion/react";
import { Btn } from "./ui";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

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

    /* Content is visible in the server HTML. JS arms the hidden state after
       mount, and a timer forces everything visible if the observer stalls. */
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
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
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

    /* Whole page motion. Every [data-slide] element flies in from its own side as
       it rises into view and flies out the opposite way as it leaves the top, both
       ways while scrolling. [data-fill] elements get --p (0 to 1) as they pass,
       which drives the 44 day counter and timeline. Never fully hidden (min 18%). */
    const slides = Array.from(el.querySelectorAll<HTMLElement>("[data-slide]"));
    const fills = Array.from(el.querySelectorAll<HTMLElement>("[data-fill]"));
    const par = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    const phases = fills.map((f) => Array.from(f.querySelectorAll<HTMLElement>(".ph")));
    const days = fills.map((f) => f.querySelector<HTMLElement>("[data-day]"));
    let queued = false;

    const motionFrame = () => {
      queued = false;
      const vh = window.innerHeight;
      const wide = window.innerWidth >= 900;
      if (!reduce) {
        const rects = slides.map((n) => n.getBoundingClientRect());
        slides.forEach((n, i) => {
          const r = rects[i];
          const side = n.dataset.slide === "l" ? -1 : n.dataset.slide === "r" ? 1 : 0;
          const dist = (wide ? 170 : 64) * parseFloat(n.dataset.dist || "1");
          const e = clamp((vh - r.top) / (vh * 0.42));
          const ee = 1 - Math.pow(1 - e, 3);
          const x = clamp((vh * 0.22 - (r.top + r.height * 0.6)) / (vh * 0.3));
          const xe = x * x;
          const tx = side * (1 - ee) * dist - side * xe * dist * 0.8;
          const ty = side === 0 ? (1 - ee) * dist * 0.6 - xe * dist * 0.4 : (1 - ee) * 30;
          const sk = -side * (1 - ee) * 8;
          n.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) skewX(${sk.toFixed(2)}deg)`;
          n.style.opacity = (0.18 + 0.82 * ee * (1 - xe)).toFixed(3);
        });
        par.forEach((n) => {
          const host = n.parentElement;
          if (!host) return;
          const r = host.getBoundingClientRect();
          if (r.bottom < -300 || r.top > vh + 300) return;
          const k = parseFloat(n.dataset.speed || "0");
          const off = r.top + r.height / 2 - vh / 2;
          n.style.transform = `translate3d(0, ${(-off * k).toFixed(1)}px, 0)`;
        });
      }
      fills.forEach((f, i) => {
        const r = f.getBoundingClientRect();
        const p = clamp((vh * 0.78 - r.top) / (r.height * 0.85 + vh * 0.05));
        f.style.setProperty("--p", p.toFixed(3));
        const idx = Math.min(3, Math.floor(p * 4));
        phases[i].forEach((ph, k) => ph.classList.toggle("on", k <= idx && p > 0.02));
        const d = days[i];
        if (d) d.dataset.v = String(1 + Math.round(43 * p)).padStart(2, "0");
      });
    };

    const onScroll = () => {
      const y = window.scrollY;
      setHide(y > last && y > 240);
      setBar(y > window.innerHeight * 0.7);
      last = y;
      if (!queued) {
        queued = true;
        requestAnimationFrame(motionFrame);
      }
    };
    let last = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    motionFrame();

    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={root} className="ax" id="top">
      <div className="ax-intro" aria-hidden>
        <i className="a" />
        <i className="b" />
        <span className="cnt"><b>APX</b><u className="num" /></span>
      </div>
      <motion.div className="ax-progress" style={{ scaleX: progress }} />

      <header className={`ax-head${hide ? " hide" : ""}`}>
        <div className="bar">
          <a href="#top" className="ax-logo" aria-label="APX, home">
            <span className="mark"><b>APX</b></span>
            <span className="tagline">Athletic Club</span>
          </a>
          <nav className="ax-nav" aria-label="Sections">
            <a href="#challenge">44 Day</a>
            <a href="#programs">Programs</a>
            <a href="#services">Services</a>
            <a href="#plans">Plans</a>
            <a href="#faq">FAQ</a>
          </nav>
          <Btn label="Free trial" href="#trial" size="sm" />
        </div>
      </header>

      {children}

      <div className={`ax-bar${bar ? " show" : ""}`}>
        <Btn label="Free trial" href="#trial" />
        <Btn label="Plans" href="#plans" variant="ghost" />
      </div>
    </div>
  );
}
