"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { OpeningScreen } from "@/components/shared/opening-screen";

/*
  Wraps the BizBuzz site shell (nav, footer, cursor, grain, smooth scroll
  and the page wrapper). Client demo pages under /demo (and the private /socal-sparkle page) carry their own
  design, so none of the BizBuzz chrome should appear on them.
*/
export function SiteChrome({
  top,
  bottom,
  floating,
  children,
}: {
  top: ReactNode;
  bottom: ReactNode;
  floating: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname?.startsWith("/academy/enroll") || pathname?.startsWith("/academy/console") || pathname?.startsWith("/team/admin") || pathname?.startsWith("/demo/") || pathname?.startsWith("/socal-sparkle") || pathname?.startsWith("/leads") || pathname?.startsWith("/marias-wax-bar") || pathname?.startsWith("/regent-motors") || pathname?.startsWith("/apx") || pathname?.startsWith("/lymphatic-sculpt") || pathname?.startsWith("/solara") || pathname?.startsWith("/veridane") || pathname?.startsWith("/blaze") || pathname?.startsWith("/glossworks") || pathname?.startsWith("/don-chispa")) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Outside .page-wrap on purpose: that wrapper has a transform, which would make this fixed screen
          position itself against the whole page instead of the visitor's screen. */}
      {pathname === "/" && <OpeningScreen />}
      <div
        className="page-wrap"
        style={{ willChange: "transform, opacity", transform: "translateZ(0)" }}
      >
        {top}
        <main>{children}</main>
        {bottom}
      </div>
      {floating}
    </>
  );
}
