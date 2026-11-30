import type { ReactNode } from "react";

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Pill button: label rolls up on hover, arrow chip swaps, colour fills from below. */
export function Btn({
  label,
  href,
  variant = "solid",
  size = "md",
  type = "button",
}: {
  label: string;
  href?: string;
  variant?: "solid" | "ghost";
  size?: "md" | "sm";
  type?: "button" | "submit";
}) {
  const cls = `aa-btn${variant === "ghost" ? " ghost" : ""}${size === "sm" ? " sm" : ""}`;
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
