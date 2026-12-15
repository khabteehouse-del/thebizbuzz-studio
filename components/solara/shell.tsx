"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { Mark, Go } from "./ui";
import { BASE, nav } from "./data";
import { Enquire } from "./enquire";

export function Shell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  /* Smooth scroll, header state and the sun on the horizon line. */
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.85, anchors: { offset: -70 } });
    let frame = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setSolid(y > 40);
      root.current?.style.setProperty("--sun", `${max > 0 ? Math.min(1, y / max) : 0}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  /* Reveal on scroll. Content is visible in the server HTML; JS arms the
     hidden state after mount and a timer forces everything visible if the
     observer ever stalls. Runs for every visitor, on every page. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    items.forEach((n) => n.classList.remove("is-in"));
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
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    items.forEach((n) => io.observe(n));
    const timer = window.setTimeout(showAll, 3500);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  const home = pathname === BASE;
  const clear = home || pathname?.endsWith("/island") || pathname?.endsWith("/dining") || pathname?.endsWith("/experiences");

  return (
    <div ref={root} className="sl">
      <header className={`sl-head${solid || !clear || open ? " solid" : ""}`}>
        <div className="sl-wrap row">
          <a href={BASE} aria-label="SOLARA home" className="brand">
            <Mark />
          </a>
          <nav aria-label="Main" className="links">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={pathname === n.href ? "on" : ""}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#enquire" className="reserve">Reserve</a>
          <button
            type="button"
            className={`burger${open ? " x" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <i /><i />
          </button>
        </div>
        <div className="horizon" aria-hidden>
          <span className="sun" />
        </div>
      </header>

      <div className={`sl-menu${open ? " open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} style={{ transitionDelay: `${open ? 80 + i * 50 : 0}ms` }} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div onClick={() => setOpen(false)}>
          <Go href="#enquire">Reserve your stay</Go>
        </div>
      </div>

      <main>{children}</main>

      <Enquire />

      <footer className="sl-foot">
        <div className="sl-wrap">
          <div className="top">
            <Mark />
            <p>
              A private island in the North Malé Atoll, forty-five minutes by seaplane from Velana International Airport.
            </p>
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
          <p className="fine">
            SOLARA is a fictional resort, designed by BizBuzz as a demo. No bookings are taken.
          </p>
        </div>
      </footer>
    </div>
  );
}
