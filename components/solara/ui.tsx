import Image from "next/image";
import type { ReactNode } from "react";

/* Wordmark: a sun dial (ring, horizon, rising sun) and SOLARA in soft serif. */
export function Mark() {
  return (
    <span className="sl-mark">
      <svg viewBox="0 0 32 32" aria-hidden>
        <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M5 19.5h22" stroke="currentColor" strokeWidth="1" />
        <path d="M10.5 19.5a5.5 5.5 0 0 1 11 0" fill="currentColor" />
        <path d="M16 6.5v3M8.6 9.6l2 2M23.4 9.6l-2 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <b>SOLARA</b>
    </span>
  );
}

/* SOLARA's button: a slim pill with a small sun. On hover the sun rises
   behind the label and floods the pill with light. Nothing drifts toward the pointer. */
export function Rise({
  href,
  children,
  tone = "ink",
  type,
  villa,
}: {
  href?: string;
  children: ReactNode;
  tone?: "ink" | "light" | "gold";
  type?: "submit";
  villa?: string;
}) {
  const inner = (
    <>
      <i className="sun" aria-hidden />
      <span className="lbl">{children}</span>
      <i className="dot" aria-hidden />
    </>
  );
  if (type) {
    return (
      <button type={type} className={`sl-rise ${tone}`}>
        {inner}
      </button>
    );
  }
  return (
    <a href={href} className={`sl-rise ${tone}`} data-villa={villa}>
      {inner}
    </a>
  );
}

/* Chapter mark: the hour of the day this part of the page belongs to. */
export function Hour({ time, label }: { time: string; label: string }) {
  return (
    <div className="sl-hour" data-hour={time} data-reveal>
      <span className="num">{time}</span>
      <span className="ln" aria-hidden />
      <span className="lb">{label}</span>
    </div>
  );
}

/* A wide photo that opens from a rounded window to full width as it scrolls in. */
export function Frame({
  src,
  alt,
  pos = "50% 50%",
  tall = false,
  priority = false,
  phone,
  side,
  children,
}: {
  side?: "right";
  src: string;
  alt: string;
  phone?: string;
  pos?: string;
  tall?: boolean;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <figure className={`sl-frame${tall ? " tall" : ""}${side ? ` ${side}` : ""}`} data-open>
      <div className="in" data-par="60">
        <Image unoptimized src={src} alt={alt} fill priority={priority} sizes="100vw" style={{ objectPosition: pos }} className={phone ? "dk" : undefined} />
        {phone && <Image unoptimized src={phone} alt={alt} fill sizes="100vw" className="mb" />}
      </div>
      {children && <figcaption className="over">{children}</figcaption>}
    </figure>
  );
}

/* A square photo at its own size, never stretched past 400px. */
export function Square({
  src,
  alt,
  cap,
  drift = 30,
  className = "",
  big = false,
}: {
  src: string;
  alt: string;
  cap?: string;
  drift?: number;
  className?: string;
  big?: boolean;
}) {
  return (
    <figure className={`sl-sq${big ? " big" : ""} ${className}`} data-reveal>
      <div className="ph" data-par={drift}>
        <Image unoptimized src={src} alt={alt} width={big ? 1254 : 623} height={big ? 1254 : 623} />
      </div>
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}
