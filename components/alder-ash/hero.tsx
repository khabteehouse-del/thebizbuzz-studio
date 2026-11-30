"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { brand, img, fallback } from "./data";

const d = (v: string) => ({ ["--d" as string]: v }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section ref={ref} className="aa-hero">
      <motion.div
        className="aa-hero-bg"
        style={{ y, backgroundImage: `url(${img("hero")}), ${fallback}` }}
        aria-hidden
      />
      <div className="aa-hero-shade" aria-hidden />
      <div className="aa-wrap aa-hero-in">
        <p className="aa-eyebrow" data-reveal>{brand.descriptor} · Est. {brand.est}</p>
        <h1 data-reveal style={d("80ms")}>
          Fire.<br />Butter.<br /><em>Time.</em>
        </h1>
        <p className="aa-hero-sub" data-reveal style={d("160ms")}>
          {brand.name}. Dry-aged beef, live-fire cooking and classical sauces, served slowly in a room built for the evening.
        </p>
        <div className="aa-cta" data-reveal style={d("240ms")}>
          <a href="#reserve" className="aa-btn">Reserve a table</a>
          <a href="#menu" className="aa-btn ghost">View the menu</a>
        </div>
      </div>
      <dl className="aa-hero-facts">
        <div><dt>Tue to Sun</dt><dd>from 18:00</dd></div>
        <div><dt>Tasting menu</dt><dd>7 courses</dd></div>
        <div><dt>Private dining</dt><dd>up to 14</dd></div>
      </dl>
    </section>
  );
}
