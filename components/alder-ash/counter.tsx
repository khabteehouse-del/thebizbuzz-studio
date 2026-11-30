"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

/* Counts up once when it scrolls into view. Shows the final number if motion is off. */
export function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [v, setV] = useState(to);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 0.84, 0.2, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, to]);

  return <span ref={ref}>{v}</span>;
}
