/* Veridane emblem: a stone arch that forms a V, an open book at its base and a rising sun. Flat matte colours. */
export function Emblem({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const navy = tone === "dark" ? "#14305a" : "#f6f8fb";
  const sun = tone === "dark" ? "#b3263a" : "#f0707f";
  const gap = tone === "dark" ? "#f6f8fb" : "#14305a";
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
      <path d="M10 66V30a22 22 0 0 1 44 0v36" fill="none" stroke={navy} strokeWidth="4" />
      <path d="M20 26l12 28 12-28" fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="17" r="4.5" fill={sun} />
      <path d="M13 58c6-3 13-3 19 0 6-3 13-3 19 0v7c-6-3-13-3-19 0-6-3-13-3-19 0z" fill={navy} />
      <path d="M32 58v7" stroke={gap} strokeWidth="1.6" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className={`vd-logo vd-logo-${tone}`}>
      <Emblem className="vd-logo-mark" tone={tone} />
      <span className="vd-logo-text">
        <b>VERIDANE</b>
        <i>University</i>
      </span>
    </span>
  );
}
