"use client";

import Image from "next/image";
import { Anton } from "next/font/google";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DUST } from "@/components/sections/voyager-feature";

/*
  The Voyager tile in Delivered work. Instead of a still picture it plays the same
  effects as the live sign-in screen: slow camera drift, the rover's flashing lights,
  rising dust and the wordmark with a light streak. Everything is sized from the tile
  itself (cq units), so it fits the wide tile on a PC and the narrower one on a phone.
  The tile's "Own product" tag and its detail panel sit on top of this.
  Styles: .vy-* (shared with the home section) and .vyt-* in app/globals.css.
*/
const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap" });

export function VoyagerTileArt() {
  const [ready, setReady] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth > 0) setReady(true);
  }, []);

  return (
    <div className="vyt" role="img" aria-label="BizBuzz Voyager interface">
      <div className="vy-art">
        <div className={`vy-cam${ready ? " ready" : ""}`}>
          <div className={`vy-stage${ready ? " ready" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={img}
              className="vy-img"
              src="/images/voyager/hero.jpg"
              alt=""
              onLoad={() => setReady(true)}
            />
            <i className="vy-light l1" />
            <i className="vy-light l2" />
            <i className="vy-light l3" />
          </div>
        </div>
        <div className={`vy-dust${ready ? " ready" : ""}`}>
          {DUST.map((d, i) => (
            <i
              key={i}
              style={{ "--x": `${d[0]}%`, "--s": `${d[1]}px`, "--t": `${d[2]}s`, "--d": `${d[3]}s`, "--dx": `${d[4]}px` } as CSSProperties}
            />
          ))}
        </div>
      </div>
      <div className="vyt-logo">
        <Image src="/images/voyager/logo.png" alt="" width={700} height={186} sizes="(min-width: 768px) 20vw, 40vw" />
        <i className="vy-streak" />
      </div>
      <div className={`vyt-title ${anton.className}`}>
        <small>BizBuzz Voyager</small>
        Chart the journey to your next customer.
      </div>
      <div className="vyt-card">
        <Image src="/images/logo/logo.png" alt="" width={127} height={34} sizes="120px" />
        <div className="vyt-name">Sign in to Voyager</div>
        <div className="vyt-in">you@example.com</div>
        <div className={`vyt-btn ${anton.className}`}>Send code</div>
      </div>
    </div>
  );
}
