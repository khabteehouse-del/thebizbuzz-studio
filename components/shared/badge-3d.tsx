/*
  Badge for demos that are real 3D webs: a small glass chip with a cube that keeps turning.
  The motion itself says "3D", so the label can stay short. Always animates.
*/
export function Badge3D({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span className={`bb3d ${className}`}>
      <span className="bb3d-cube" aria-hidden>
        <i style={{ transform: "rotateY(0deg) translateZ(7px)" }} />
        <i style={{ transform: "rotateY(90deg) translateZ(7px)" }} />
        <i style={{ transform: "rotateY(180deg) translateZ(7px)" }} />
        <i style={{ transform: "rotateY(270deg) translateZ(7px)" }} />
        <i style={{ transform: "rotateX(90deg) translateZ(7px)" }} />
        <i style={{ transform: "rotateX(-90deg) translateZ(7px)" }} />
      </span>
      <b>{label}</b>
      <style>{`
        .bb3d{position:absolute;z-index:5;display:inline-flex;align-items:center;gap:10px;padding:6px 14px 6px 10px;border-radius:999px;background:rgba(7,12,22,.78);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px rgba(24,212,232,.55),0 10px 28px -8px rgba(24,212,232,.7);color:#e8fbff;perspective:420px}
        .bb3d b{font-size:.625rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
        .bb3d-cube{position:relative;width:14px;height:14px;transform-style:preserve-3d;animation:bb3dSpin 5s linear infinite;margin:3px}
        .bb3d-cube i{position:absolute;inset:0;border:1.5px solid #18d4e8;background:rgba(24,212,232,.16);box-shadow:0 0 8px rgba(24,212,232,.7)}
        @keyframes bb3dSpin{from{transform:rotateX(-24deg) rotateY(0deg)}to{transform:rotateX(-24deg) rotateY(360deg)}}
      `}</style>
    </span>
  );
}
