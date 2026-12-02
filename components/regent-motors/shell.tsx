"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "motion/react";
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

    /* Soft 3D tilt on cards (mouse only). Buttons never move. */
    const onMove = (ev: PointerEvent) => {
      if (reduce || ev.pointerType !== "mouse") return;
      const c = (ev.target as HTMLElement).closest<HTMLElement>(".rm-tilt");
      if (!c) return;
      const r = c.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width - 0.5;
      const py = (ev.clientY - r.top) / r.height - 0.5;
      c.style.setProperty("--rx", `${(-py * 5).toFixed(2)}deg`);
      c.style.setProperty("--ry", `${(px * 6).toFixed(2)}deg`);
      c.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      c.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    const onLeave = (ev: PointerEvent) => {
      const c = (ev.target as HTMLElement).closest<HTMLElement>(".rm-tilt");
      if (!c) return;
      c.style.setProperty("--rx", "0deg");
      c.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerout", onLeave, { passive: true });

    /* Scroll parallax for the floating props and bubbles. */
    const par = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    const parallax = () => {
      if (reduce) return;
      const vh = window.innerHeight;
      par.forEach((n) => {
        const host = n.parentElement;
        if (!host) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) return;
        const k = parseFloat(n.dataset.speed || "0");
        const off = r.top + r.height / 2 - vh / 2;
        n.style.transform = `translate3d(0, ${(-off * k).toFixed(1)}px, 0)`;
      });
    };

    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHide(y > last && y > 240);
      setBar(y > window.innerHeight * 0.7);
      last = y;
      parallax();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchor);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerout", onLeave);
      window.removeEventListener("scroll", onScroll);
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={root} className="rm" id="top">
      <div className="rm-intro" aria-hidden>
        <i className="a" />
        <i className="b" />
        <span className="cnt"><b>REGENT MOTORS</b><u className="num" /></span>
      </div>
      <motion.div className="rm-progress" style={{ scaleX: progress }} />

      <header className={`rm-head${hide ? " hide" : ""}`}>
        <div className="bar">
          <a href="#top" className="rm-logo" aria-label="Regent Motors, home">
            <span className="mark" aria-hidden />
            <span>
              REGENT <b>MOTORS</b>
            </span>
          </a>
          <nav className="rm-nav" aria-label="Sections">
            <a href="#collection">Collection</a>
            <a href="#experience">Experience</a>
            <a href="#showroom">Showroom</a>
            <a href="#finance">Finance</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <Btn label="Test drive" href="#drive" size="sm" />
        </div>
      </header>

      {children}

      <div className={`rm-bar${bar ? " show" : ""}`}>
        <Btn label="Test drive" href="#drive" />
        <Btn label="Collection" href="#collection" variant="ghost" />
      </div>
    </div>
  );
}
