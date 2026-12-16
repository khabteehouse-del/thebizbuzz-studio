"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

/* Before and after slider on the same car. Drag, tap or use the arrow keys. */
export function GwCompare() {
  const [v, setV] = useState(50);
  return (
    <div className="gw-cmp" style={{ "--c": `${v}%` } as CSSProperties}>
      <div className="gw-cmp-img gw-cmp-dirty" role="img" aria-label="The car caked in mud before the detail" />
      <div
        className="gw-cmp-img gw-cmp-clean"
        role="img"
        aria-label="The same car after the detail, mirror finish"
        style={{ clipPath: `inset(0 0 0 ${v}%)` }}
      />
      <span className="gw-cmp-tag gw-cmp-tag-l">Before</span>
      <span className="gw-cmp-tag gw-cmp-tag-r">After</span>
      <div className="gw-cmp-handle" style={{ left: `${v}%` }} aria-hidden>
        <i />
        <b>
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M12 3 C16 8 19 11 19 14.5 A7 7 0 0 1 5 14.5 C5 11 8 8 12 3 Z" fill="currentColor" />
          </svg>
        </b>
      </div>
      <input
        className="gw-cmp-range"
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        aria-label="Slide to compare before and after"
      />
    </div>
  );
}
