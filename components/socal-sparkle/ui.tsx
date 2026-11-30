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

/* Cloud divider: round, undistorted scallops with a very thin light-blue outline.
   Outline circles are drawn first, then the fills on top, so only the outer edge shows. */
export function Suds({ flip = false, tone = "white" }: { flip?: boolean; tone?: "white" | "mist" | "teal" | "aqua" }) {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const dots = Array.from({ length: 34 }, (_, i) => {
    const r = 22 + rnd() * 20;
    return { x: Math.round((i / 34) * 1480 - 20 + rnd() * 16), y: Math.round(78 - rnd() * 14), r: Math.round(r) };
  });
  return (
    <div className={`sc-suds ${tone}${flip ? " flip" : ""}`} aria-hidden>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice">
        {dots.map((d, i) => (
          <circle key={`o${i}`} className="o" cx={d.x} cy={d.y} r={d.r} />
        ))}
        {dots.map((d, i) => (
          <circle key={`f${i}`} className="f" cx={d.x} cy={d.y} r={d.r} />
        ))}
        <rect className="f" x="0" y="80" width="1440" height="44" />
      </svg>
    </div>
  );
}
