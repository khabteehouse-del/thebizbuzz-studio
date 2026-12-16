import type { Metadata, Viewport } from "next";
import { Barlow, Big_Shoulders_Display } from "next/font/google";
import "@/components/blaze/blaze.css";
import { BzNav } from "@/components/blaze/nav";
import { BzFooter } from "@/components/blaze/footer";
import { BzChat } from "@/components/blaze/chat";
import { BzMotion } from "@/components/blaze/motion";
import { PHONE, TEL } from "@/components/blaze/data";

const display = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--bz-display",
  display: "swap",
});

const sans = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--bz-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Blaze Pressure Co. | Private preview", template: "%s | Blaze Pressure Co." },
  description: "A fictional pressure washing company website prepared by BizBuzz as a demo design.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#101417",
};

export default function BlazeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`bz-root ${display.variable} ${sans.variable}`}>
      <BzMotion />
      <BzNav />
      <main>{children}</main>
      <BzFooter />

      {/* Always on screen: call and free quote */}
      <div className="bz-dock">
        <a className="bz-btn bz-btn-ghost" href={`tel:${TEL}`}>
          <span>Call {PHONE}</span>
        </a>
        <a className="bz-btn bz-btn-fire" href="#quote">
          <span>Free quote</span>
        </a>
      </div>

      <BzChat />
      <a
        href="/demos"
        aria-label="Back to BizBuzz demos"
        className="bz-back"
      >
        <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden>
          <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>BizBuzz</span>
      </a>
    </div>
  );
}
