"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EyeOff } from "lucide-react";
import { CapIcon } from "@/components/academy/icons";

/*
  Floating BizBuzz Academy graduate cap, with the name written inside the circle. It keeps
  the same right inset as the Google Business Profile launcher, stays hidden
  on first load, and slides in once a visitor has scrolled about one
  screen (and slides out again when they scroll back to the top). Tapping it opens the Academy page. A small crossed-out eye (no cross mark) hides it until the page is reloaded. It is not shown on the Academy
  page itself. No magnet or drift on hover.
  Styles: .acfloat in app/globals.css.
*/

export function AcademyFloat() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    /* Shown only once the first screen is behind the visitor, and tucked away
       again when they scroll back up, so it never sits on top of the hero. */
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/academy")) return null;

  const show = scrolled && !closed;

  return (
    <div
      className="acfloat"
      data-show={show}
      aria-hidden={!show}
    >
      <Link
        href="/academy"
        className="acfloat-link"
        aria-label="BizBuzz AI Academy: classes start in January, enrol now"
        tabIndex={show ? 0 : -1}
      >
        <span className="acfloat-pill" aria-hidden="true">
          <span className="acfloat-pill-shine" />
          <span className="acfloat-pill-text acfloat-pill-text--a">Classes start January</span>
          <span className="acfloat-pill-text acfloat-pill-text--b">Enrol now!</span>
        </span>
        <span className="acfloat-orb">
          <span className="acfloat-spark acfloat-spark--1" aria-hidden="true" />
          <span className="acfloat-spark acfloat-spark--2" aria-hidden="true" />
          <span className="acfloat-spark acfloat-spark--3" aria-hidden="true" />
          <span className="acfloat-spark acfloat-spark--4" aria-hidden="true" />
          <span className="acfloat-new" aria-hidden="true">NEW</span>
          <span className="acfloat-ring" aria-hidden="true" />
          <span className="acfloat-ring acfloat-ring--2" aria-hidden="true" />
          <span className="acfloat-disc">
            <CapIcon className="acfloat-cap" width={26} height={26} />
            <span className="acfloat-name" aria-hidden="true">
              <span>BizBuzz</span>
              <span>Academy</span>
            </span>
          </span>
        </span>
      </Link>
      <button
        type="button"
        className="acfloat-hide"
        onClick={() => setClosed(true)}
        aria-label="Hide the BizBuzz Academy button until the page is reloaded"
        tabIndex={show ? 0 : -1}
      >
        <EyeOff size={13} aria-hidden="true" />
      </button>
    </div>
  );
}
