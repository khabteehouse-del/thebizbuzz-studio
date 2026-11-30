/* Pseudo 3D cleaning props, drawn in SVG with soft gradients and highlights. */

export function SprayBottle({ id = "sb" }: { id?: string }) {
  return (
    <svg viewBox="0 0 220 340" width="100%" role="img" aria-label="Spray bottle">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" x2="1">
          <stop offset="0" stopColor="#9cf0ec" />
          <stop offset=".45" stopColor="#2bb8b8" />
          <stop offset="1" stopColor="#0a5f66" />
        </linearGradient>
        <linearGradient id={`${id}-h`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bfeeee" />
        </linearGradient>
        <linearGradient id={`${id}-g`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6d27a" />
          <stop offset="1" stopColor="#d49a2c" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="328" rx="78" ry="9" fill="#0a2a2e" opacity=".14" />
      <rect x="34" y="132" width="132" height="190" rx="38" fill={`url(#${id}-b)`} />
      <path d="M52 160c-6 30-6 100 0 140" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".45" fill="none" />
      <rect x="54" y="190" width="92" height="78" rx="16" fill="#fff" opacity=".94" />
      <circle cx="84" cy="228" r="15" fill="#bfeeee" stroke="#12898e" strokeWidth="3" />
      <circle cx="112" cy="214" r="9" fill="#eaf8f8" stroke="#12898e" strokeWidth="3" />
      <circle cx="116" cy="240" r="6" fill="#eaf8f8" stroke="#12898e" strokeWidth="3" />
      <rect x="76" y="100" width="48" height="40" rx="10" fill="#0c6b70" />
      <rect x="60" y="56" width="104" height="52" rx="20" fill={`url(#${id}-h)`} />
      <rect x="150" y="68" width="48" height="22" rx="10" fill="#e9fbfb" />
      <circle cx="198" cy="79" r="6" fill="#0c6b70" />
      <path d="M96 110c-2 22 2 40 16 46l8-12c-8-6-10-18-8-34z" fill={`url(#${id}-g)`} />
      <rect x="68" y="62" width="50" height="9" rx="4.5" fill="#fff" opacity=".8" />
    </svg>
  );
}

export function Sponge({ id = "sp" }: { id?: string }) {
  return (
    <svg viewBox="0 0 240 150" width="100%" role="img" aria-label="Sponge">
      <defs>
        <linearGradient id={`${id}-t`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe9a6" />
          <stop offset="1" stopColor="#f2c24f" />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#22b8b4" />
          <stop offset="1" stopColor="#0c6b70" />
        </linearGradient>
      </defs>
      <ellipse cx="124" cy="136" rx="92" ry="8" fill="#0a2a2e" opacity=".14" />
      <path d="M36 52l30-24h150l-26 24z" fill="#fff3c4" />
      <path d="M190 52l26-24v62l-26 26z" fill="#d9a53a" />
      <rect x="22" y="52" width="168" height="64" rx="12" fill={`url(#${id}-t)`} />
      <rect x="22" y="94" width="168" height="26" rx="10" fill={`url(#${id}-s)`} />
      {[
        [48, 72, 6], [78, 66, 4], [112, 76, 7], [146, 68, 5], [170, 80, 4], [64, 84, 4], [128, 62, 3],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.8} fill="#c8922a" opacity=".55" />
      ))}
      <rect x="34" y="58" width="60" height="6" rx="3" fill="#fff" opacity=".6" />
    </svg>
  );
}

export function Bucket({ id = "bk" }: { id?: string }) {
  return (
    <svg viewBox="0 0 240 260" width="100%" role="img" aria-label="Bucket of suds">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" x2="1">
          <stop offset="0" stopColor="#7fe3e0" />
          <stop offset=".5" stopColor="#14a0a2" />
          <stop offset="1" stopColor="#09565d" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="250" rx="82" ry="8" fill="#0a2a2e" opacity=".14" />
      <path d="M52 92 Q120 12 188 92" stroke="#0a2a2e" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".75" />
      <path d="M40 90h160l-20 150a14 14 0 0 1-14 12H74a14 14 0 0 1-14-12z" fill={`url(#${id}-b)`} />
      <ellipse cx="120" cy="90" rx="80" ry="20" fill="#0c6b70" />
      <path d="M62 120c-2 40 2 80 8 106" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".4" fill="none" />
      <rect x="72" y="150" width="96" height="44" rx="12" fill="#fff" opacity=".92" />
      <circle cx="104" cy="172" r="11" fill="#bfeeee" stroke="#12898e" strokeWidth="3" />
      <circle cx="132" cy="166" r="7" fill="#eaf8f8" stroke="#12898e" strokeWidth="3" />
      {[
        [78, 84, 20], [108, 70, 26], [144, 72, 24], [172, 86, 18], [126, 56, 18], [96, 52, 14],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#fff" stroke="#bfeeee" strokeWidth="3" />
          <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#fff" />
        </g>
      ))}
    </svg>
  );
}

export function Mop({ id = "mp" }: { id?: string }) {
  const strands = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg viewBox="0 0 160 420" width="100%" role="img" aria-label="Mop">
      <defs>
        <linearGradient id={`${id}-h`} x1="0" x2="1">
          <stop offset="0" stopColor="#e9fbfb" />
          <stop offset="1" stopColor="#7fd0d2" />
        </linearGradient>
        <linearGradient id={`${id}-m`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bfeeee" />
        </linearGradient>
      </defs>
      <rect x="72" y="10" width="16" height="250" rx="8" fill={`url(#${id}-h)`} />
      <rect x="74" y="20" width="4" height="220" rx="2" fill="#fff" opacity=".8" />
      <rect x="58" y="252" width="44" height="26" rx="8" fill="#0c6b70" />
      <rect x="62" y="258" width="36" height="5" rx="2.5" fill="#e2b04a" />
      {strands.map((i) => {
        const x = 30 + i * 10;
        const sway = (i - 5) * 4;
        return (
          <path
            key={i}
            d={`M${80 + (i - 5) * 2} 278 C ${x - 10} 320, ${x + sway} 370, ${x - 6 + sway} 408`}
            stroke={`url(#${id}-m)`}
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
      <path d="M52 290c-6 30-4 70 4 100" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" fill="none" />
    </svg>
  );
}

export function Duster({ id = "du" }: { id?: string }) {
  const plumes = [
    { r: -62, c: "#9be6e3" }, { r: -42, c: "#fff" }, { r: -22, c: "#5fd0cd" },
    { r: 0, c: "#fff" }, { r: 22, c: "#5fd0cd" }, { r: 42, c: "#fff" }, { r: 62, c: "#9be6e3" },
  ];
  return (
    <svg viewBox="0 0 220 380" width="100%" role="img" aria-label="Feather duster">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" stopColor="#f6d27a" />
          <stop offset="1" stopColor="#c98d24" />
        </linearGradient>
      </defs>
      {plumes.map((p, i) => (
        <g key={i} transform={`rotate(${p.r} 110 190)`}>
          <ellipse cx="110" cy="96" rx="20" ry="86" fill={p.c} stroke="#12898e" strokeWidth="2" opacity=".96" />
          <path d="M110 22v160" stroke="#12898e" strokeWidth="2" opacity=".35" />
        </g>
      ))}
      <rect x="98" y="186" width="24" height="42" rx="8" fill={`url(#${id}-g)`} />
      <rect x="102" y="224" width="16" height="140" rx="8" fill="#0c6b70" />
      <rect x="106" y="232" width="3" height="120" rx="1.5" fill="#fff" opacity=".4" />
    </svg>
  );
}

export function ChatPhone({ id = "cp" }: { id?: string }) {
  return (
    <svg viewBox="0 0 160 170" width="100%" role="img" aria-label="Text message">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1fc4cf" />
          <stop offset="1" stopColor="#087f80" />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9f3f3" />
        </linearGradient>
      </defs>
      <ellipse cx="78" cy="160" rx="46" ry="6" fill="#0b2f3d" opacity=".14" />
      <g transform="rotate(-8 78 90)">
        <rect x="38" y="14" width="76" height="140" rx="16" fill={`url(#${id}-b)`} />
        <rect x="44" y="22" width="64" height="124" rx="11" fill={`url(#${id}-s)`} />
        <rect x="66" y="26" width="20" height="4" rx="2" fill="#087f80" opacity=".35" />
        <rect x="50" y="42" width="38" height="16" rx="8" fill="#55dde0" />
        <rect x="62" y="64" width="40" height="16" rx="8" fill="#087f80" />
        <rect x="50" y="86" width="30" height="14" rx="7" fill="#55dde0" />
        <path d="M46 24c-4 30-4 80 0 118" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" fill="none" />
      </g>
      <g>
        <path d="M96 20h46a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-22l-14 12v-12h-10a12 12 0 0 1-12-12V32a12 12 0 0 1 12-12z" fill="#fff" stroke="#55dde0" strokeWidth="3" />
        <circle cx="104" cy="41" r="4.5" fill="#087f80" />
        <circle cx="119" cy="41" r="4.5" fill="#55dde0" />
        <circle cx="134" cy="41" r="4.5" fill="#e2b04a" />
      </g>
    </svg>
  );
}

export function PriceTag({ id = "pt" }: { id?: string }) {
  return (
    <svg viewBox="0 0 160 170" width="100%" role="img" aria-label="Price tag">
      <defs>
        <linearGradient id={`${id}-t`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bdeff1" />
        </linearGradient>
        <linearGradient id={`${id}-c`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f6d27a" />
          <stop offset="1" stopColor="#d49a2c" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="160" rx="48" ry="6" fill="#0b2f3d" opacity=".14" />
      <circle cx="112" cy="112" r="34" fill={`url(#${id}-c)`} />
      <circle cx="112" cy="112" r="26" fill="none" stroke="#fff" strokeWidth="3" opacity=".7" />
      <text x="112" y="124" textAnchor="middle" fontSize="34" fontWeight="800" fill="#7a5410" fontFamily="system-ui, sans-serif">$</text>
      <g transform="rotate(-14 66 70)">
        <path d="M22 34h58a10 10 0 0 1 7 3l38 38a10 10 0 0 1 0 14l-34 34a10 10 0 0 1-14 0L18 82a10 10 0 0 1-3-7V41a7 7 0 0 1 7-7z" fill={`url(#${id}-t)`} stroke="#55dde0" strokeWidth="3" />
        <circle cx="38" cy="54" r="7" fill="#087f80" />
        <path d="M38 54C30 34 20 24 8 22" stroke="#087f80" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="56" y="62" width="34" height="8" rx="4" fill="#55dde0" />
        <rect x="56" y="78" width="22" height="8" rx="4" fill="#087f80" opacity=".8" />
      </g>
    </svg>
  );
}

export function HouseSparkle({ id = "hs2" }: { id?: string }) {
  const star = (x: number, y: number, r: number, c: string) => (
    <path
      key={`${x}-${y}`}
      d={`M${x} ${y - r}Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}z`}
      fill={c}
    />
  );
  return (
    <svg viewBox="0 0 160 170" width="100%" role="img" aria-label="Sparkling clean home">
      <defs>
        <linearGradient id={`${id}-r`} x1="0" x2="1">
          <stop offset="0" stopColor="#1fc4cf" />
          <stop offset="1" stopColor="#087f80" />
        </linearGradient>
        <linearGradient id={`${id}-w`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d3f4f4" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="158" rx="56" ry="6" fill="#0b2f3d" opacity=".14" />
      <rect x="32" y="74" width="96" height="78" rx="8" fill={`url(#${id}-w)`} />
      <path d="M22 80L80 28l58 52z" fill={`url(#${id}-r)`} />
      <path d="M36 78L80 40" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
      <rect x="68" y="104" width="24" height="48" rx="6" fill="#55dde0" />
      <circle cx="87" cy="130" r="2.5" fill="#087f80" />
      <rect x="40" y="96" width="20" height="20" rx="4" fill="#bdeff1" stroke="#55dde0" strokeWidth="2.5" />
      <rect x="100" y="96" width="20" height="20" rx="4" fill="#bdeff1" stroke="#55dde0" strokeWidth="2.5" />
      {star(132, 36, 16, "#e2b04a")}
      {star(26, 52, 11, "#55dde0")}
      {star(142, 92, 9, "#ffffff")}
      {star(110, 22, 7, "#55dde0")}
    </svg>
  );
}
