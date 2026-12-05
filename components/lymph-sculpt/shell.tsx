"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Btn } from "./ui";
import { brand, nav } from "./data";

/*
  Page shell: tide curtain on arrival, a header that frosts as you scroll,
  reveal-on-scroll, and a phone booking dock.

  Reveal safety (same lesson as the BizBuzz site): content is visible in the
  server HTML. JS only arms the hidden state after mount, and a timer forces
  everything visible if the observer never fires.
*/
export function Shell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const [dock, setDock] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const showAll = () => items.forEach((n) => n.classList.add("is-in"));
    let io: IntersectionObserver | null = null;
    let timer = 0;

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
        { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
      );
      items.forEach((n) => io!.observe(n));
      timer = window.setTimeout(showAll, 4500);
    }

    const onAnchor = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      ev.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    };
    document.addEventListener("click", onAnchor);

    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 40);
      setDock(y > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={root} className="ls">
      <div className="ls-tide" aria-hidden>
        <span>{brand.short}</span>
      </div>

      <header className={`ls-head${stuck ? " stuck" : ""}`}>
        <a href="#top" className="ls-logo" aria-label={brand.name}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M12 2c3.6 4.4 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.4-6.6 6-11Z" fill="currentColor" />
          </svg>
          <span>{brand.short}</span>
        </a>
        <nav className="ls-nav" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <Btn label="Book" href="#book" variant="light" />
      </header>

      <main id="top">{children}</main>

      <a href="#book" className={`ls-dock${dock ? " on" : ""}`} aria-hidden={!dock} tabIndex={dock ? 0 : -1}>
        Book a session
      </a>
    </div>
  );
}
