"use client";

import { useEffect, useRef } from "react";
import { img } from "./data";

/*
  A 3D emoji beside a photo caption. Each one flies in from its own side of the screen when its
  photo comes into view, lands with a small bounce, and its shadow gathers under it.
  It plays again once the photo has left the screen and come back.
*/
export type Mood = "yum" | "laugh" | "zip" | "love";

export function Emoji({ mood }: { mood: Mood }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const photo = el?.closest("figure");
    if (!el || !photo) return;
    const land = new IntersectionObserver(([e]) => e.isIntersecting && el.classList.add("is-in"), { rootMargin: "0px 0px -4% 0px", threshold: 0.6 });
    const gone = new IntersectionObserver(([e]) => !e.isIntersecting && el.classList.remove("is-in"));
    land.observe(el);
    gone.observe(photo);
    return () => {
      land.disconnect();
      gone.disconnect();
    };
  }, []);

  return (
    <span ref={ref} className={`dc-emoji dc-emoji-${mood}`} aria-hidden>
      <i />
      <img src={img(`emoji-${mood}`)} alt="" width={320} height={320} loading="lazy" decoding="async" />
    </span>
  );
}
