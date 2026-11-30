"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { brand, img, fallback, press } from "./data";
import { Btn } from "./ui";

const embers = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 53) % 100,
  s: 2 + ((i * 7) % 4),
  t: 7 + ((i * 5) % 9),
  dl: -((i * 3) % 11),
}));

const d = (v: string) => ({ ["--d" as string]: v }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} className="aa-hero">
      <div className="aa-hero-frame">
        <motion.div
          className="aa-hero-bg"
          style={{ y, backgroundImage: `url(${img("kitchen")}), ${fallback}` }}
          aria-hidden
        />
        <div className="aa-hero-shade" aria-hidden />
        <div className="aa-glow g1" aria-hidden />
        <div className="aa-glow g2" aria-hidden />
        <div className="aa-embers" aria-hidden>
          {embers.map((e, i) => (
            <i key={i} style={{ left: `${e.x}%`, width: e.s, height: e.s, animationDuration: `${e.t}s`, animationDelay: `${e.dl}s` }} />
          ))}
        </div>
        <div className="aa-floats" aria-hidden>
          <div className="fl a" style={{ backgroundImage: `url(${img("main")}), ${fallback}` }} />
          <div className="fl b" style={{ backgroundImage: `url(${img("chef")}), ${fallback}` }} />
          <div className="fl c" style={{ backgroundImage: `url(${img("drinks")}), ${fallback}` }} />
        </div>

        <div className="aa-hero-in">
          <div className="aa-hero-copy">
            <p className="aa-eyebrow" data-reveal>{brand.descriptor} · Est. {brand.est}</p>
            <h1 data-reveal="lines" aria-label="Fire. Butter. Time.">
              <span className="ln"><span style={d("0ms")}>Fire.</span></span>
              <span className="ln"><span style={d("120ms")}>Butter.</span></span>
              <span className="ln"><span style={d("240ms")}><em>Time.</em></span></span>
            </h1>
          </div>

          <aside className="aa-hero-card" data-reveal style={d("420ms")}>
            <p className="k">Tonight</p>
            <h2>The Chef&apos;s Table, seven courses.</h2>
            <p className="s">Dry-aged beef, live fire and classical sauces. Seats from 18:00.</p>
            <div className="btns">
              <Btn label="Reserve a table" href="#reserve" />
              <Btn label="View the menu" href="#menu" variant="ghost" />
            </div>
          </aside>
        </div>

        <div className="aa-hero-foot">
          <span className="aa-scroll" aria-hidden><i /> Scroll</span>
          <ul className="aa-press" aria-label="Press">
            {press.map((p) => (<li key={p}>{p}</li>))}
          </ul>
        </div>
      </div>
    </section>
  );
}
