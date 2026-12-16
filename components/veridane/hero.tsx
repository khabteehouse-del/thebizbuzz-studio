import Image from "next/image";
import type { CSSProperties } from "react";
import { ALT, BIG, IMG, PHONE_SMALL, SMALL } from "@/components/veridane/data";

/*
  Opening banner. VERIDANE UNIVERSITY is written on a matte navy backdrop. Then 34 photos fly in from the left and
  right edges, each landing with a white flash, until they cover the whole banner and hide the name. A light sweep
  crosses the finished mosaic and the headline plate fades in. Pure CSS, no scripts, and it plays for every visitor.
*/
function fly(i: number, delay: number): CSSProperties {
  const side = i % 2 === 0 ? -1 : 1;
  const dy = (((i * 37) % 7) - 3) * 7;
  const rot = (((i * 53) % 11) - 5) * 4;
  return {
    "--dx": `${side * 115}vw`,
    "--dy": `${dy}vh`,
    "--r": `${rot}deg`,
    "--d": `${delay.toFixed(2)}s`,
  } as CSSProperties;
}

export function VdHero() {
  return (
    <section className="vd-hero" aria-label="Veridane University">
      <div className="vd-name" aria-hidden="true">
        <b>VERIDANE</b>
        <i>UNIVERSITY</i>
      </div>

      <div className="vd-mosaic">
        {SMALL.map((id, i) => (
          <div
            key={id}
            className={`vd-tile${i >= PHONE_SMALL ? " vd-m-hide" : ""}`}
            style={fly(i, 0.25 + i * 0.065)}
          >
            <Image src={`${IMG}/${id}.webp`} alt={ALT[id]} fill sizes="(max-width: 900px) 25vw, 10vw" unoptimized loading="eager" />
          </div>
        ))}
        {BIG.map((id, i) => (
          <div key={id} className={`vd-tile vd-big vd-big-${i + 1}`} style={fly(SMALL.length + i, 2.2 + i * 0.25)}>
            <Image src={`${IMG}/${id}.webp`} alt={ALT[id]} fill sizes="(max-width: 900px) 50vw, 20vw" unoptimized loading="eager" />
          </div>
        ))}
      </div>

      <div className="vd-shimmer" aria-hidden="true" />

      <div className="vd-plate">
        <p className="vd-eyebrow">Est. 1894 &middot; British honours degrees &middot; American credit transfer</p>
        <h1>Veridane University</h1>
        <p className="vd-plate-sub">
          A university for people who want to build things that matter. Thirty eight thousand students, one open campus.
        </p>
        <div className="vd-plate-cta">
          <a href="/veridane/apply" className="vd-btn">
            Apply now
          </a>
          <a href="#programmes" className="vd-btn vd-btn-light">
            Explore programmes
          </a>
        </div>
      </div>
    </section>
  );
}
