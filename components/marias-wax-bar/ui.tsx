import type { CSSProperties, ReactNode } from "react";

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Pill button: label rolls on hover, arrow chip swaps, colour fills from below. */
export function Btn({
  label,
  href,
  variant = "solid",
  size = "md",
  type = "button",
}: {
  label: string;
  href?: string;
  variant?: "solid" | "ghost" | "light" | "gold";
  size?: "md" | "sm" | "lg";
  type?: "button" | "submit";
}) {
  const cls = `bw-btn ${variant}${size !== "md" ? ` ${size}` : ""}`;
  const inner: ReactNode = (
    <>
      <span className="lbl"><span>{label}</span><span aria-hidden>{label}</span></span>
      <span className="chip"><Arrow /><Arrow /></span>
    </>
  );
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <button type={type} className={cls}>{inner}</button>
  );
}

/* Floating wrapper. Outer node is moved by scroll parallax (data-speed),
   inner node does the idle float, so the two transforms never fight. */
export function Float({
  children,
  speed = 0.1,
  style,
  delay = 0,
  dur = 7,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  style?: CSSProperties;
  delay?: number;
  dur?: number;
  className?: string;
}) {
  return (
    <div className={`bw-fl ${className}`} data-speed={speed} style={style} aria-hidden>
      <div className="in" style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }}>
        {children}
      </div>
    </div>
  );
}

export function Stars() {
  return (
    <span className="bw-stars" aria-label="Five stars">
      {"★★★★★"}
    </span>
  );
}
