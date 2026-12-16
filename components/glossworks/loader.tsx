"use client";

import { useEffect, useState } from "react";
import "./loader.css";
import { GwMark } from "./logo";

/* Opening screen: the badge draws in, a shine bar fills, then the page is revealed. */
export function GwLoader() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setOut(true), 1900);
    const t2 = window.setTimeout(() => setGone(true), 2700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`gwl ${out ? "is-out" : ""}`} aria-hidden>
      <div className="gwl-in">
        <div className="gwl-mark">
          <GwMark size={84} />
          <i className="gwl-ring" />
        </div>
        <p className="gwl-word">
          <b>GLOSS</b>
          <i>WORKS</i>
        </p>
        <p className="gwl-sub">Mobile Detailing</p>
        <div className="gwl-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
