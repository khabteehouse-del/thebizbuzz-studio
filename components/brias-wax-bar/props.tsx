import type { CSSProperties } from "react";

/* Butterfly: wings flap with CSS (scaleX), body stays still. */
export function Butterfly({ size = 90, hue = "pink", style }: { size?: number; hue?: "pink" | "violet"; style?: CSSProperties }) {
  const a = hue === "pink" ? ["#ff7ac8", "#c026d3"] : ["#c58bff", "#6d28d9"];
  const id = `bf-${hue}`;
  return (
    <svg className="bw-bf" width={size} height={size * 0.82} viewBox="0 0 120 98" style={style} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a[0]} />
          <stop offset="1" stopColor={a[1]} />
        </linearGradient>
      </defs>
      <g className="wl">
        <path d="M60 50C42 8 4 6 8 38c3 18 34 24 52 12Z" fill={`url(#${id})`} />
        <path d="M60 53C40 62 20 90 40 93c14 2 20-22 20-40Z" fill={`url(#${id})`} opacity=".9" />
        <path d="M60 50C44 22 22 16 16 30" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
      </g>
      <g className="wr">
        <path d="M60 50c18-42 56-44 52-12-3 18-34 24-52 12Z" fill={`url(#${id})`} />
        <path d="M60 53c20 9 40 37 20 40-14 2-20-22-20-40Z" fill={`url(#${id})`} opacity=".9" />
        <path d="M60 50c16-28 38-34 44-20" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
      </g>
      <ellipse cx="60" cy="56" rx="3.4" ry="20" fill="#2a0a45" />
      <path d="M58 38C54 26 48 20 44 18M62 38c4-12 10-18 14-20" fill="none" stroke="#2a0a45" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* Wax pot with glossy pink wax and a drip. */
export function WaxPot({ size = 180 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.05} viewBox="0 0 160 168" aria-hidden>
      <defs>
        <linearGradient id="wp-body" x1="0" x2="1">
          <stop offset="0" stopColor="#4a1f7a" />
          <stop offset=".5" stopColor="#2a0f4d" />
          <stop offset="1" stopColor="#14052b" />
        </linearGradient>
        <radialGradient id="wp-wax" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffc2e6" />
          <stop offset=".55" stopColor="#ff5fb8" />
          <stop offset="1" stopColor="#d3188e" />
        </radialGradient>
        <linearGradient id="wp-drip" x1="0" x2="1">
          <stop offset="0" stopColor="#ff8fd0" />
          <stop offset="1" stopColor="#e2279f" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="158" rx="58" ry="8" fill="#000" opacity=".35" />
      <path d="M22 62h116l-10 88c-1 6-6 10-12 10H44c-6 0-11-4-12-10Z" fill="url(#wp-body)" />
      <path d="M30 70h12l-6 78c-3-1-5-3-5-6Z" fill="#fff" opacity=".12" />
      <ellipse cx="80" cy="62" rx="58" ry="16" fill="#3a1766" />
      <ellipse cx="80" cy="62" rx="50" ry="12" fill="url(#wp-wax)" />
      <ellipse cx="62" cy="58" rx="16" ry="3.4" fill="#fff" opacity=".55" />
      <path d="M118 70c6 0 9 4 9 10v24c0 5-3 8-8 8-4 0-6-3-6-7V82c0-6 0-12 5-12Z" fill="url(#wp-drip)" />
      <circle cx="119" cy="128" r="6" fill="url(#wp-drip)" />
      <path d="M20 66c-12 0-16 14-10 26 4 8 12 10 16 4" fill="none" stroke="#6d28d9" strokeWidth="7" strokeLinecap="round" />
      <rect x="40" y="96" width="80" height="26" rx="6" fill="#ff5fb8" opacity=".18" />
      <text x="80" y="114" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffd0ec" letterSpacing="2">WAX BAR</text>
    </svg>
  );
}

/* Cloth wax strip with a pink wax smear. */
export function WaxStrip({ size = 200 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.42} viewBox="0 0 220 92" aria-hidden>
      <defs>
        <linearGradient id="ws-cloth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff7fc" />
          <stop offset="1" stopColor="#f2c9e6" />
        </linearGradient>
        <linearGradient id="ws-wax" x1="0" x2="1">
          <stop offset="0" stopColor="#ff9bd5" />
          <stop offset="1" stopColor="#e2279f" />
        </linearGradient>
      </defs>
      <path d="M6 14c0-5 3-8 8-8h192c6 0 10 4 10 9v62c0 5-4 9-10 9H14c-5 0-8-3-8-8Z" fill="url(#ws-cloth)" />
      <path d="M44 6h132v80H44Z" fill="url(#ws-wax)" opacity=".92" />
      <path d="M44 6c8 10 8 22 0 32s-8 22 0 32 6 12 0 16" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <path d="M52 20h116M52 40h116M52 60h116" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 14v64M200 14v64" stroke="#d9a3c9" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 5" />
    </svg>
  );
}

export function Spatula({ size = 220 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.2} viewBox="0 0 220 44" aria-hidden>
      <defs>
        <linearGradient id="sp-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d6a8" />
          <stop offset="1" stopColor="#c99a62" />
        </linearGradient>
        <linearGradient id="sp-wax" x1="0" x2="1">
          <stop offset="0" stopColor="#ffa6da" />
          <stop offset="1" stopColor="#e2279f" />
        </linearGradient>
      </defs>
      <rect x="6" y="12" width="170" height="20" rx="10" fill="url(#sp-wood)" />
      <path d="M150 8h40c14 0 26 6 26 14s-12 14-26 14h-40c-6 0-8-4-8-14s2-14 8-14Z" fill="url(#sp-wax)" />
      <ellipse cx="184" cy="16" rx="18" ry="3" fill="#fff" opacity=".5" />
    </svg>
  );
}

export function WaxDrop({ size = 70 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 60 78" aria-hidden>
      <defs>
        <radialGradient id="wd" cx=".35" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffd0ec" />
          <stop offset=".5" stopColor="#ff5fb8" />
          <stop offset="1" stopColor="#c0168a" />
        </radialGradient>
      </defs>
      <path d="M30 2C30 2 6 32 6 50a24 24 0 0 0 48 0C54 32 30 2 30 2Z" fill="url(#wd)" />
      <ellipse cx="20" cy="46" rx="5" ry="10" fill="#fff" opacity=".55" transform="rotate(14 20 46)" />
    </svg>
  );
}

/* Wax-drip edge used as a divider between sections. `fill` is the colour of the section it hangs from. */
export function Drip({ fill = "#0e0116", flip = false, seed = 7 }: { fill?: string; flip?: boolean; seed?: number }) {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const n = 22;
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const w = 18 + rnd() * 26;
    const x = (i / n) * 1440 + rnd() * 20;
    const len = 18 + rnd() * (i % 3 === 0 ? 74 : 40);
    parts.push(`M${x.toFixed(0)} 0h${w.toFixed(0)}v${len.toFixed(0)}a${(w / 2).toFixed(1)} ${(w / 2).toFixed(1)} 0 0 1 -${w.toFixed(0)} 0Z`);
  }
  return (
    <div className={`bw-drip${flip ? " flip" : ""}`} aria-hidden>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="dr-g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ff5fb8" />
            <stop offset="1" stopColor="#d3188e" />
          </linearGradient>
        </defs>
        <rect width="1440" height="10" fill="url(#dr-g)" />
        <path d={parts.join("")} fill="url(#dr-g)" />
        <path d="M0 0h1440v8H0Z" fill={fill} opacity="0" />
      </svg>
    </div>
  );
}
