"use client";

import type { ServiceId } from "./data";

/* Adds a treatment to the price builder, then the page scrolls to it. */
export function PickBtn({ id, label }: { id: ServiceId; label: string }) {
  return (
    <a
      href="#price"
      className="bw-btn solid sm"
      onClick={() => window.dispatchEvent(new CustomEvent("bw-pick", { detail: id }))}
    >
      <span className="lbl"><span>{label}</span><span aria-hidden>{label}</span></span>
      <span className="chip">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
