"use client";

import { useEffect, useRef } from "react";

/*
  Photo caption that pops up out of the picture when it is reached, on a solid block shadow.
  The outer tag never moves, so it can be watched; only the label inside it is animated.
  It pops again once the photo has left the screen and come back.
*/
export function DcCaption({ children }: { children: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const photo = el?.closest("figure");
    if (!el || !photo) return;
    // phones have the call bar along the bottom, so wait until the caption is above it
    const low = window.innerWidth <= 820 ? "-9%" : "-1%";
    const show = new IntersectionObserver(([e]) => e.isIntersecting && el.classList.add("is-up"), { rootMargin: `0px 0px ${low} 0px`, threshold: 0.7 });
    const gone = new IntersectionObserver(([e]) => !e.isIntersecting && el.classList.remove("is-up"));
    show.observe(el);
    gone.observe(photo);
    return () => {
      show.disconnect();
      gone.disconnect();
    };
  }, []);

  return (
    <figcaption ref={ref}>
      <b>{children}</b>
    </figcaption>
  );
}
