"use client";

import { useEffect, useRef } from "react";

/*
  The chop. A slanted straight blade drops over the hero as you scroll: red steel,
  then a thin yellow and a thin black cutting line. Plain shapes, so the line is razor sharp on any screen.
  The lettering is painted on the steel: it falls with it, leaning back, and lands flat.
*/
export function Blade({ bind }: { bind: (draw: (p: number) => void) => void }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const layers = Array.from(el.children) as HTMLElement[];
    const draw = (p: number) => {
      el.style.visibility = p <= 0.001 ? "hidden" : "visible";
      const h = el.clientHeight;
      const slope = layers[0].offsetHeight - h * 1.02;
      const band = el.clientWidth > 820 ? 4 : 3;
      // slow lift-off, then it falls
      const y = Math.pow(p, 1.15) * (h + slope + band * 4) - band * 4;
      layers.forEach((layer, i) => {
        layer.style.transform = `translate3d(0, ${(y + band * (layers.length - 1 - i)).toFixed(1)}px, 0)`;
      });
      const lean = Math.max(0, 1 - Math.max(0, p - 0.25) / 0.7);
      el.style.setProperty("--lean", lean.toFixed(3));
    };
    draw(0);
    bind(draw);
  }, [bind]);

  return (
    <div className="dc-blade" ref={box} aria-hidden>
      <i className="dc-blade-k"><b /></i>
      <i className="dc-blade-y"><b /></i>
      <i className="dc-blade-r">
        <b>
          <span className="dc-chop">
            <span>Chop</span>
            <span>chop!</span>
            <em>Lunch waits for nobody</em>
          </span>
        </b>
      </i>
    </div>
  );
}
