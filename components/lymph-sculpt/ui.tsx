"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* Petal button: a champagne ripple blooms out from the arrow on hover. */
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

/* Fade in, or "drain" an image in from the top like a falling water line. */
export function Rv({
  children,
  kind = "fade",
  d = 0,
  className,
}: {
  children: ReactNode;
  kind?: "fade" | "drain";
  d?: number;
  className?: string;
}) {
  return (
    <div data-reveal={kind} className={className} style={{ "--d": `${d}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/* Moving water line between two sections. */
export function Wave({ color }: { color: string }) {
  return (
    <div className="ls-wave" aria-hidden>
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none">
        <g fill={color}>
          <path d="M0 70 Q150 20 300 70 T600 70 T900 70 T1200 70 V120 H0Z" />
          <path transform="translate(1200 0)" d="M0 70 Q150 20 300 70 T600 70 T900 70 T1200 70 V120 H0Z" />
        </g>
      </svg>
    </div>
  );
}
