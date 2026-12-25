"use client";

import { useCallback, useEffect, useRef } from "react";
import { PHONE, TEL, WA_HELLO, img } from "./data";
import { CallIcon, CartIcon, ChatIcon } from "./icons";
import { Ketchup } from "./ketchup";

const BITS = [
  { n: "p2", c: "b1", z: 46 },
  { n: "p5", c: "b2", z: 70 },
  { n: "p10", c: "b3", z: 28 },
  { n: "p1", c: "b4", z: 110 },
  { n: "p4", c: "b5", z: 56 },
  { n: "p8", c: "b6", z: 34 },
];

/* Layers from back to front: street, lettering, the woman, floating food, ketchup. */
export function DcHero() {
  const root = useRef<HTMLElement>(null);
  const drawRef = useRef<(p: number) => void>(() => {});
  const poke = useRef<() => void>(() => {});
  const bind = useCallback((d: (p: number) => void) => {
    drawRef.current = d;
    poke.current();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let mx = 0, my = 0, x = 0, y = 0, raf = 0, lastP = -1;
    const frame = () => {
      raf = 0;
      x += (mx - x) * 0.09;
      y += (my - y) * 0.09;
      const range = el.offsetHeight - window.innerHeight;
      const s = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(1, range)));
      const p = Math.min(1, Math.max(0, (s - 0.06) / 0.9));
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      el.style.setProperty("--s", s.toFixed(4));
      if (p !== lastP) {
        lastP = p;
        drawRef.current(p);
      }
      if (Math.abs(mx - x) + Math.abs(my - y) > 0.002) go();
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      go();
    };
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      mx = Math.max(-1, Math.min(1, e.gamma / 28));
      my = Math.max(-1, Math.min(1, (e.beta - 45) / 34));
      go();
    };
    poke.current = () => {
      lastP = -1;
      go();
    };
    go();
    window.addEventListener("scroll", go, { passive: true });
    window.addEventListener("resize", go);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("deviceorientation", tilt);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", go);
      window.removeEventListener("resize", go);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("deviceorientation", tilt);
    };
  }, []);

  return (
    <section className="dc-hero" ref={root} id="top">
      <div className="dc-stage">
        <div className="dc-photo dc-photo-bg">
          <img
            src={img("hero-bg-x")}
            srcSet={`${img("hero-bg-xm")} 2422w, ${img("hero-bg-x")} 4844w`}
            sizes="(max-width: 820px) 300vw, 135vw"
            alt="Don Chispa smiling behind his red street cart, stacked with burritos, loaded fries and hot dogs"
            fetchPriority="high"
          />
        </div>
        <h1 className="dc-big">
          <span>Taste</span> <span>the</span> <span>spark</span>
        </h1>
        <div className="dc-photo dc-photo-girl">
          <img
            src={img("hero-girl-x")}
            srcSet={`${img("hero-girl-xm")} 2422w, ${img("hero-girl-x")} 4844w`}
            sizes="(max-width: 820px) 300vw, 135vw"
            alt="A laughing woman holding out a loaded hot dog"
            fetchPriority="high"
          />
          <span className="dc-steam" aria-hidden>
            <img src={img("steam")} alt="" fetchPriority="low" decoding="async" />
          </span>
        </div>
        <div className="dc-photo dc-bits" aria-hidden>
          {BITS.map((b) => (
            <span key={b.n} className={`dc-bit ${b.c}`} style={{ "--z": b.z } as React.CSSProperties}>
              <img src={img(b.n)} alt="" />
            </span>
          ))}
        </div>
        <div className="dc-hero-act">
          <p>Hot dogs, burritos and loaded fries, fired up on the streets of Austin.</p>
          <a className="dc-tk dc-tk-red" href={`tel:${TEL}`}>
            <i><CallIcon /></i>
            <span>Call {PHONE}</span>
          </a>
          <a className="dc-tk dc-tk-lime" href={WA_HELLO} target="_blank" rel="noopener noreferrer">
            <i><ChatIcon /></i>
            <span>WhatsApp us</span>
          </a>
          <a className="dc-tk dc-tk-pink" href="#book">
            <i><CartIcon /></i>
            <span>Book the cart</span>
          </a>
        </div>
        <Ketchup bind={bind} />
      </div>
    </section>
  );
}
