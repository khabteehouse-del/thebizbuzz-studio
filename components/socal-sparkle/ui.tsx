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
  const cls = `sc-btn ${variant}${size !== "md" ? ` ${size}` : ""}`;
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
    <div className={`sc-fl ${className}`} data-speed={speed} style={style} aria-hidden>
      <div className="in" style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }}>
        {children}
      </div>
    </div>
  );
}

export function Bubble({ size = 60, style }: { size?: number; style?: CSSProperties }) {
  return <span className="sc-bub" style={{ width: size, height: size, ...style }} aria-hidden />;
}

export function Stars() {
  return (
    <span className="sc-stars" aria-label="Five stars">
      {"★★★★★"}
    </span>
  );
}

/* Suds divider: deterministic circles so server and client markup match. */
export function Suds({ flip = false, tone = "white" }: { flip?: boolean; tone?: "white" | "mist" | "teal" }) {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const dots = Array.from({ length: 46 }, (_, i) => {
    const x = (i / 46) * 1440 + rnd() * 30;
    const r = 12 + rnd() * 34;
    const y = 90 - rnd() * 30 - r * 0.2;
    return { x: Math.round(x), y: Math.round(y), r: Math.round(r) };
  });
  return (
    <div className={`sc-suds ${tone}${flip ? " flip" : ""}`} aria-hidden>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <rect x="0" y="92" width="1440" height="40" />
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} />
        ))}
      </svg>
    </div>
  );
}
