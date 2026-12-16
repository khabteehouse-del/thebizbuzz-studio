/*
  Original Blaze Pressure Co. logo: a heavy slanted wordmark with a lightning bolt
  cutting through it. Drawn in code, so it stays sharp at any size on PC and phone.
*/
const BOLT = "M15 0 L1 26 H10 L5 48 L27 17 H17 L24 0 Z";

export function BzMark({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="bzm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38e6f7" />
          <stop offset="1" stopColor="#0fa9c0" />
        </linearGradient>
      </defs>
      <path d="M32 3 C46 20 56 30 56 41 A24 24 0 0 1 8 41 C8 30 18 20 32 3 Z" fill="url(#bzm)" />
      <path d="M33 14 L21 38 H30 L26 54 L44 28 H35 L40 14 Z" fill="#ff6a1a" stroke="#101417" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function BzLogo({ height = 46, tagline = true }: { height?: number; tagline?: boolean }) {
  const w = tagline ? 252 : 214;
  const h = tagline ? 64 : 52;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      height={height}
      width={(height * w) / h}
      role="img"
      aria-label="Blaze Pressure Co."
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="bzl-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bff6fb" />
        </linearGradient>
      </defs>
      <g transform="skewX(-9) translate(10 0)">
        <text
          x="0"
          y="46"
          style={{ fontFamily: "var(--bz-display)" }}
          fontWeight="900"
          fontSize="58"
          letterSpacing="2"
          fill="url(#bzl-a)"
          stroke="#101417"
          strokeWidth="0"
        >
          BLAZE
        </text>
      </g>
      {/* the bolt that cuts through the word */}
      <g transform="translate(112 -3) scale(1.06)">
        <path d={BOLT} fill="#101417" transform="translate(2 2)" />
        <path d={BOLT} fill="#ff6a1a" stroke="#101417" strokeWidth="3" strokeLinejoin="round" paintOrder="stroke" />
      </g>
      {tagline && (
        <g>
          <rect x="6" y="54" width="34" height="3" fill="#18d4e8" transform="skewX(-9)" />
          <text
            x="50"
            y="60"
            style={{ fontFamily: "var(--bz-sans)" }}
            fontWeight="700"
            fontSize="10.5"
            letterSpacing="5.2"
            fill="#18d4e8"
          >
            PRESSURE CO.
          </text>
        </g>
      )}
    </svg>
  );
}
