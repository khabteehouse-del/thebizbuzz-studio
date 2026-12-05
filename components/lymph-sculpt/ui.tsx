"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* Two fine gold lines, open and free: the contour of a woman resting on her stomach with her feet lifted
   (head, slope of the back, waist, rise of the hip, calves), and a small curve beneath for the chest. */
export function Streak() {
  const top = "M10 44 C12 32 20 20 32 20 C42 20 46 30 44 38 C48 44 58 40 70 34 C92 24 118 30 140 42 C152 48 160 46 170 36 C182 20 200 10 214 16 C226 22 232 40 242 50 C250 56 258 44 266 32 C270 26 276 16 284 6 C287 2 292 4 290 10";
  const wash = top + " L290 84 L10 84 Z";
  return (
    <svg className="streak" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden>
      <path className="fill" d={wash} />
      <path className="line" d={top} vectorEffect="non-scaling-stroke" />
      <path className="line soft" d="M14 74 C24 84 44 84 58 73" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* Button: its outline is the reclining silhouette. */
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
      <Streak />
      <span className="t">{label}</span>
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
