"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { Mark, Rise } from "./ui";
import { BASE, nav } from "./data";
import { RANGES, palette, sun, clock, phase } from "./day";
import { Enquire } from "./enquire";

export function Shell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const dialHand = useRef<SVGGElement>(null);
  const dialTime = useRef<HTMLSpanElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname() || BASE;
  const [open, setOpen] = useState(false);

  /* The day engine: scroll position becomes an hour, the hour becomes colour and light. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const [h0, h1] = RANGES[pathname] ?? RANGES[BASE];
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9, anchors: { offset: -40 } });
    lenisRef.current = lenis;
    let frame = 0;
    let last = "";

    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const h = h0 + (h1 - h0) * p;
      const c = palette(h);
      const s = sun(h);
      el.style.setProperty("--bg", c.bg);
      el.style.setProperty("--bg2", c.bg2);
      el.style.setProperty("--ink", c.ink);
      el.style.setProperty("--acc", c.acc);
      el.style.setProperty("--glow", c.glow);
      el.style.setProperty("--sx", `${s.x}%`);
      el.style.setProperty("--sy", `${s.y}%`);
      el.style.setProperty("--night", `${s.night}`);
      const t = clock(h);
      if (t !== last) {
        last = t;
        if (clockRef.current) clockRef.current.textContent = t;
        if (phaseRef.current) phaseRef.current.textContent = phase(h);
        if (dialTime.current) dialTime.current.textContent = t;
        if (dialHand.current) dialHand.current.style.transform = `rotate(${(h / 24) * 360}deg)`;
      }
      /* Images that open up and drift as they pass through the screen */
      const vh = window.innerHeight;
      el.querySelectorAll<HTMLElement>("[data-open]").forEach((n) => {
        const r = n.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        n.style.setProperty("--o", k.toFixed(3));
      });
      el.querySelectorAll<HTMLElement>("[data-par]").forEach((n) => {
        const r = n.getBoundingClientRect();
        const mid = (r.top + r.height / 2 - vh / 2) / vh;
        n.style.setProperty("--py", `${(mid * Number(n.dataset.par || 40)).toFixed(1)}px`);
      });
    };

    const raf = (time: number) => {
      lenis.raf(time);
      paint();
      frame = requestAnimationFrame(raf);
    };
    paint();
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [pathname]);

  /* Reveal on scroll. Visible in the server HTML; armed after mount; a timer
     shows everything if the observer stalls. On for every visitor. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    el.dataset.js = "1";
    const showAll = () => items.forEach((n) => n.classList.add("is-in"));
    if (typeof IntersectionObserver === "undefined") {
      showAll();
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    items.forEach((n) => io.observe(n));
    const timer = window.setTimeout(showAll, 3500);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  /* The dial jumps to the next hour on the page. */
  const nextHour = () => {
    const marks = Array.from(document.querySelectorAll<HTMLElement>("[data-hour]"));
    const next = marks.find((m) => m.getBoundingClientRect().top > 90);
    const target = next ?? document.getElementById("enquire");
    if (target) lenisRef.current?.scrollTo(target, { offset: -20, duration: 1.8 });
  };

  return (
    <div ref={root} className="sl">
      <div className="sl-sky" aria-hidden>
        <i className="glow" />
        <i className="disc" />
        <i className="stars" />
      </div>

      <header className="sl-head">
        <a href={BASE} aria-label="SOLARA home" className="brand">
          <Mark />
        </a>
        <p className="time" aria-label="Time on the island">
          <span ref={clockRef} className="t">06:00</span>
          <span ref={phaseRef} className="ph">Dawn</span>
        </p>
        <div className="right">
          <a href="#enquire" className="res">Reserve</a>
          <button
            type="button"
            className={`menu${open ? " x" : ""}`}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <i aria-hidden><b /><b /></i>
          </button>
        </div>
      </header>

      <div className={`sl-menu${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="inner">
          <p className="lbl">A day at SOLARA</p>
          <nav aria-label="Main">
            <a href={BASE} tabIndex={open ? 0 : -1} className={pathname === BASE ? "on" : ""}>
              <em>Home</em>The whole day
            </a>
            {nav.map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                tabIndex={open ? 0 : -1}
                className={pathname === n.href ? "on" : ""}
                style={{ transitionDelay: `${open ? 120 + i * 60 : 0}ms` }}
              >
                <em>{n.hour}</em>
                {n.label}
              </a>
            ))}
          </nav>
          <div onClick={() => setOpen(false)}>
            <Rise href="#enquire" tone="light">Reserve your stay</Rise>
          </div>
        </div>
      </div>

      <main>{children}</main>

      <Enquire />

      <footer className="sl-foot">
        <div className="sl-wrap">
          <div className="top">
            <Mark />
            <p>A private island in the North Malé Atoll, forty-five minutes by seaplane from Velana International Airport.</p>
          </div>
          <div className="cols">
            <div>
              <h4>Stay</h4>
              {nav.slice(0, 3).map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            </div>
            <div>
              <h4>Discover</h4>
              {nav.slice(3).map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            </div>
            <div>
              <h4>Contact</h4>
              <span>reservations@solara-island.com</span>
              <span>+960 400 7000</span>
            </div>
          </div>
          <p className="fine">SOLARA is a fictional resort, designed by BizBuzz as a demo. No bookings are taken.</p>
        </div>
      </footer>

      <button type="button" className="sl-dial" onClick={nextHour} aria-label="Move to the next hour">
        <svg viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r="44" className="ring" />
          {Array.from({ length: 24 }, (_, i) => (
            <line
              key={i}
              x1="50"
              y1="8"
              x2="50"
              y2={i % 6 === 0 ? 15 : 11.5}
              className="tick"
              transform={`rotate(${i * 15} 50 50)`}
            />
          ))}
          <g ref={dialHand} className="hand">
            <line x1="50" y1="50" x2="50" y2="17" />
            <circle cx="50" cy="15" r="5" />
          </g>
        </svg>
        <span ref={dialTime} className="dt">06:00</span>
      </button>
    </div>
  );
}
