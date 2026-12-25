"use client";

import { useEffect, useRef } from "react";

/*
  The chop. A slanted straight blade drops over the hero as you scroll: red steel,
  then a yellow and a black cutting edge. Plain shapes, so the line is razor sharp on any screen.
  The two edges spread a little in mid-fall and close up again at the bottom.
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
      const band = Math.max(15, Math.min(34, el.clientWidth * 0.015));
      // slow lift-off, then it falls
      const y = Math.pow(p, 1.15) * (h + slope + band * 4) - band * 4;
      const gap = band * (1 + Math.sin(Math.PI * p) * 0.5);
      layers.forEach((layer, i) => {
        layer.style.transform = `translate3d(0, ${(y + gap * (layers.length - 1 - i)).toFixed(1)}px, 0)`;
      });
    };
    draw(0);
    bind(draw);
  }, [bind]);

  return (
    <div className="dc-blade" ref={box} aria-hidden>
      <i className="dc-blade-k"><b /></i>
      <i className="dc-blade-y"><b /></i>
      <i className="dc-blade-r"><b /></i>
    </div>
  );
}
