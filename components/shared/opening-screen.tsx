"use client";

import { useEffect, useLayoutEffect, useState } from "react";

/*
  Home opening film, about 3 seconds, once per browser session.

    0.1s  light streaks rush in from every direction
    1.4s  they collapse into one flash
    1.5s  the logo forms out of the flash, a lens flare sweeps across
    2.5s  the screen splits like doors and the page appears behind it

  All CSS (see .bb-open in globals.css), no animation library and no
  image beyond the 35 KB logo, so it never holds up the page: the page loads
  underneath the whole time. A tiny script in the layout head hides it on a
  repeat visit before first paint; this component covers soft navigation.
  Skipped for visitors who asked for reduced motion. Hidden from screen
  readers.
*/
const STREAKS = Array.from({ length: 72 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    a: Math.round(i * 5 + r(1) * 4),
    d: (r(2) * 0.75).toFixed(2),
    l: (14 + r(3) * 26).toFixed(1),
    w: (1 + r(4) * 1.6).toFixed(1),
    o: (0.45 + r(5) * 0.55).toFixed(2),
  };
});

export function OpeningScreen() {
  const [skip, setSkip] = useState(false);

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem("bb-intro")) setSkip(true);
      else sessionStorage.setItem("bb-intro", "1");
    } catch {
      /* private mode: just play it */
    }
  }, []);

  /* When the film is over, take it out of the page completely so nothing of it can linger. */
  useEffect(() => {
    const t = window.setTimeout(() => setSkip(true), 3500);
    return () => window.clearTimeout(t);
  }, []);

  if (skip) return null;

  return (
    <div className="bb-open" aria-hidden="true">
      <div className="bb-door bb-door-l" />
      <div className="bb-door bb-door-r" />
      <div className="bb-stage">
        {STREAKS.map((s, i) => (
          <span
            key={i}
            className="bb-streak"
            style={{ "--a": `${s.a}deg`, "--d": `${s.d}s`, "--l": `${s.l}vmax`, "--w": `${s.w}px`, "--o": s.o } as React.CSSProperties}
          >
            <i />
          </span>
        ))}
        <div className="bb-flash" />
        <div className="bb-flare" />
        <div className="bb-flare bb-flare-soft" />
        <div className="bb-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/logo-load.webp" alt="" width={640} height={170} fetchPriority="high" decoding="async" />
          <span className="bb-sweep" />
        </div>
      </div>
    </div>
  );
}
