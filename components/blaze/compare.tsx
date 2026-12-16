"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

/* Zoomed before/after slider. Drag, tap or use the arrow keys. */
export function BzCompare() {
  const [v, setV] = useState(50);
  return (
    <div className="bz-cmp" style={{ "--c": `${v}%` } as CSSProperties}>
      <div className="bz-cmp-img bz-cmp-dirty" role="img" aria-label="Close up of the stained concrete before cleaning" />
      <div
        className="bz-cmp-img bz-cmp-clean"
        role="img"
        aria-label="Close up of the same concrete after cleaning"
        style={{ clipPath: `inset(0 0 0 ${v}%)` }}
      />
      <span className="bz-cmp-tag bz-cmp-tag-l">Before</span>
      <span className="bz-cmp-tag bz-cmp-tag-r">After</span>
      <div className="bz-cmp-handle" style={{ left: `${v}%` }} aria-hidden>
        <i />
        <b>
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M13 2 5 14h6l-2 8 10-13h-6l2-7z" fill="currentColor" />
          </svg>
        </b>
      </div>
      <input
        className="bz-cmp-range"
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
