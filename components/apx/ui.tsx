"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";

/* Skewed block button: thick slab with knurled metal texture. A lime stripe sweeps
   across on hover, and a tap pops a "+1 REP" counter. */
export function Btn({
  label,
  href,
  variant = "solid",
  size = "md",
  type = "button",
}: {
  label: string;
  href?: string;
  variant?: "solid" | "ghost" | "hot";
  size?: "md" | "sm" | "lg";
  type?: "button" | "submit";
}) {
  const [reps, setReps] = useState(0);
  const timer = useRef(0);
  const cls = `ax-btn ${variant}${size !== "md" ? ` ${size}` : ""}`;
  const pop = () => {
    setReps((n) => n + 1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setReps(0), 900);
  };
  const inner: ReactNode = (
    <>
      <span className="face">
        <span className="t">{label}</span>
      </span>
      {reps > 0 && (
        <span key={reps} className="rep" aria-hidden>
          +{reps} REP
        </span>
      )}
    </>
  );
  return href ? (
    <a href={href} className={cls} onClick={pop}>
      {inner}
    </a>
  ) : (
    <button type={type} className={cls} onClick={pop}>
      {inner}
    </button>
  );
}

/* Round badge with a ring of rotating text. The hero call to action. */
export function Ring({ href, text = "START FREE TRIAL", small = false }: { href: string; text?: string; small?: boolean }) {
  const t = `${text} • ${text} • `;
  return (
    <a href={href} className={`ax-ring${small ? " small" : ""}`} aria-label={text.toLowerCase()}>
      <svg viewBox="0 0 200 200" className="spin" aria-hidden>
        <defs>
          <path id="ax-circ" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <text>
          <textPath href="#ax-circ" startOffset="0">
            {t}
          </textPath>
        </text>
      </svg>
      <span className="core" aria-hidden>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
        </svg>
      </span>
    </a>
  );
}

export function Stars() {
  return (
    <span className="ax-stars" aria-label="Five stars">
      {"★★★★★"}
    </span>
  );
}
