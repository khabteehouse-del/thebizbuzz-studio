import Image from "next/image";
import type { ReactNode } from "react";

/*
  Page hero banner: a wide picture with slow movement (a gentle zoom, a light
  sweep and a few drifting specks) behind the page heading. Pure CSS, so
  nothing can hide the text, and reduced motion switches the movement off.
*/
export function HeroBanner({
  src,
  alt = "",
  position = "50% 50%",
  mobileSrc,
  children,
  className = "",
  shade = "left",
}: {
  src: string;
  alt?: string;
  position?: string;
  mobileSrc?: string;
  children: ReactNode;
  className?: string;
  /* Which side the dark fade sits on, so the text stays readable */
  shade?: "left" | "full";
}) {
  return (
    <div className={`hero-banner relative isolate overflow-hidden rounded-3xl border border-line ${className}`}>
      <div className="hb-zoom absolute inset-0 -z-20">
        {mobileSrc ? (
          <Image src={mobileSrc} alt={alt} fill priority sizes="100vw" className="object-cover md:hidden" style={{ objectPosition: position }} />
        ) : null}
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1280px) 1240px, 100vw"
          className={`object-cover ${mobileSrc ? "hidden md:block" : ""}`}
          style={{ objectPosition: position }}
        />
      </div>
      <div className={`absolute inset-0 -z-10 ${shade === "left" ? "hb-shade-left" : "hb-shade-full"}`} aria-hidden />
      <div className="hb-sweep absolute inset-0 -z-10" aria-hidden />
      <div className="hb-specks absolute inset-0 -z-10" aria-hidden>
        <i /><i /><i /><i /><i /><i />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
