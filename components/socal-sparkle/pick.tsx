"use client";

import type { ServiceId } from "./data";

/* Preselects a service in the estimator, then the page scrolls to it. */
export function PickBtn({ id, label }: { id: ServiceId; label: string }) {
  return (
    <a
      href="#estimate"
      className="sc-btn solid sm"
      onClick={() => window.dispatchEvent(new CustomEvent("sc-pick", { detail: id }))}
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
