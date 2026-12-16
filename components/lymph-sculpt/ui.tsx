"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* The button's line: a single continuous one-line drawing of a woman, turned to rest on her side. */
export function Streak() {
  return <img className="streak" src="/images/lymph-sculpt/line.png" alt="" aria-hidden width={1350} height={210} />;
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
