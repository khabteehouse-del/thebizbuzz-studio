import Image from "next/image";
import type { ReactNode } from "react";

/* Wordmark: a half sun resting on the horizon, then SOLARA in spaced serif capitals. */
export function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={`sl-mark${small ? " small" : ""}`}>
      <svg viewBox="0 0 40 24" aria-hidden>
        <path d="M8 18a12 12 0 0 1 24 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M14 18a6 6 0 0 1 12 0" fill="currentColor" opacity="0.85" />
        <path d="M2 18h36M8 21.5h24" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
      <b>SOLARA</b>
    </span>
  );
}

/* SOLARA's own link style: a fine underline that draws in from the left,
   and a long arrow whose shaft stretches on hover. Nothing ever drifts toward the pointer. */
export function Go({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a href={href} className={`sl-go${light ? " light" : ""}`}>
      <span>{children}</span>
      <svg viewBox="0 0 40 10" aria-hidden>
        <path d="M0 5h37M33 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="sl-eyebrow">{children}</p>;
}

/* Photo at its own size. Small sheet crops get a max width so they never stretch soft. */
export function Pic({
  src,
  alt,
  w,
  h,
  className = "",
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`sl-pic ${className}`} data-reveal>
      <Image unoptimized
        src={src}
        alt={alt}
        width={w}
        height={h}
        quality={90}
        priority={priority}
        sizes={sizes ?? `(max-width: 800px) 85vw, ${Math.min(w, 600)}px`}
      />
    </figure>
  );
}

/* Text-only page opening: no hero photo, just type and space. */
export function Intro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="sl-intro">
      <div className="sl-wrap narrow">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 data-reveal>{title}</h1>
        <i className="sl-rule" aria-hidden data-reveal />
        {children && <div className="sl-lede" data-reveal>{children}</div>}
      </div>
    </header>
  );
}

/* Full-bleed photo opening with words laid over the lower edge. */
export function Banner({
  src,
  alt,
  eyebrow,
  title,
  children,
  pos = "50% 50%",
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  pos?: string;
}) {
  return (
    <header className="sl-banner">
      <Image unoptimized src={src} alt={alt} fill priority quality={90} sizes="100vw" style={{ objectPosition: pos }} />
      <div className="shade" aria-hidden />
      <div className="sl-wrap">
        <div className="txt">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          {children && <div className="sub">{children}</div>}
        </div>
      </div>
    </header>
  );
}
