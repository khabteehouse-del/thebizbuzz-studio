/*
  Original GLOSSWORKS logo: a chrome rimmed badge with a water drop and a four point
  shine, plus a wide wordmark cut by a diagonal gloss slash. Drawn in code, so it stays
  sharp at any size on PC and phone.
*/
export function GwMark({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="gwm-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#1c6bff" />
        </linearGradient>
        <linearGradient id="gwm-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#9aa5b8" />
          <stop offset="1" stopColor="#e9eef7" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="17" fill="#0a101c" stroke="url(#gwm-chrome)" strokeWidth="2.6" />
      <path d="M32 11 C42 24 49 31 49 40 A17 17 0 0 1 15 40 C15 31 22 24 32 11 Z" fill="url(#gwm-blue)" />
      <path d="M38 27 L40.2 33.8 L47 36 L40.2 38.2 L38 45 L35.8 38.2 L29 36 L35.8 33.8 Z" fill="#fff" />
    </svg>
  );
}

export function GwLogo({ size = 38, tagline = true }: { size?: number; tagline?: boolean }) {
  return (
    <span className="gw-logo" aria-label="GLOSSWORKS Mobile Detailing" role="img">
      <GwMark size={size} />
      <span className="gw-logo-text">
        <span className="gw-word">
          <b>GLOSS</b>
          <i>WORKS</i>
        </span>
        {tagline && <small>Mobile Detailing</small>}
      </span>
    </span>
  );
}
