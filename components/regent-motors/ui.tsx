import type { CSSProperties, ReactNode } from "react";

/* Car button: a side-profile silhouette. Body is clipped to a bonnet and cabin shape,
   wheels and a headlight sit on top, speed lines trail behind and stay open at the far end. */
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
  const cls = `rm-btn ${variant}${size !== "md" ? ` ${size}` : ""}`;
  const inner: ReactNode = (
    <>
      <span className="body">{label}</span>
      <i className="ln a" aria-hidden />
      <i className="ln b" aria-hidden />
      <i className="wh a" aria-hidden />
      <i className="wh b" aria-hidden />
      <i className="hl" aria-hidden />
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
    <div className={`rm-fl ${className}`} data-speed={speed} style={style} aria-hidden>
      <div className="in" style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }}>
        {children}
      </div>
    </div>
  );
}

export function Stars() {
  return (
    <span className="rm-stars" aria-label="Five stars">
      {"★★★★★"}
    </span>
  );
}
