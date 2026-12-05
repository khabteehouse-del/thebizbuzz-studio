"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* Button: a soft light sweeps across it on hover. */
export function Btn({
  label,
  href,
  variant = "ink",
  type = "button",
}: {
  label: string;
  href?: string;
  variant?: "ink" | "light";
  type?: "button" | "submit";
}) {
  const cls = `ls-btn ${variant}`;
  const inner: ReactNode = (
    <>
      <span className="t">{label}</span>
      <svg className="ar" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <button type={type} className={cls}>{inner}</button>
  );
}

/* Text link with a line that draws itself. */
export function Draw({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className="ls-draw">
      <span>{label}</span>
    </a>
  );
}

/*
  Picture with a graceful fallback: if the photo is not in place yet, a soft
  tide gradient shows instead of a broken image.
*/
export function Pic({
  src,
  alt,
  pos = "50% 50%",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  pos?: string;
  priority?: boolean;
  className?: string;
}) {
  const [bad, setBad] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setBad(true);
  }, []);

  return (
    <span className={`ls-pic ${className}`} data-ph={bad ? "1" : undefined}>
      {!bad && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setBad(true)}
          style={{ objectPosition: pos }}
        />
      )}
    </span>
  );
}

/* Fade up, or "bloom": a picture opens from its centre while settling in. */
export function Rv({
  children,
  kind = "fade",
  d = 0,
  className,
}: {
  children: ReactNode;
  kind?: "fade" | "bloom";
  d?: number;
  className?: string;
}) {
  return (
    <div data-reveal={kind} className={className} style={{ "--d": `${d}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/* Rotating seal of words that sits on the corner of the hero picture. */
export function Seal() {
  return (
    <div className="ls-seal" aria-hidden>
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="lsRing" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
        </defs>
        <g className="spin">
          <text>
            <textPath href="#lsRing" startOffset="0">
              Drainage · Maderotherapy · Sculpting ·
            </textPath>
          </text>
        </g>
        <path className="leaf" d="M100 74c13 16 20 27 20 39a20 20 0 0 1-40 0c0-12 7-23 20-39Z" />
      </svg>
    </div>
  );
}
