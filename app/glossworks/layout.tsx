import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "@/components/glossworks/gloss.css";
import { GwNav } from "@/components/glossworks/nav";
import { GwFooter } from "@/components/glossworks/footer";
import { GwChat } from "@/components/glossworks/chat";
import { GwMotion } from "@/components/glossworks/motion";
import { GwLoader } from "@/components/glossworks/loader";
import { PHONE, TEL } from "@/components/glossworks/data";

const display = Unbounded({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--gw-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--gw-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "GLOSSWORKS Mobile Detailing | Private preview", template: "%s | GLOSSWORKS" },
  description: "A fictional mobile car detailing website prepared by BizBuzz as a demo design.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#05070b",
};

export default function GlossworksLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`gw-root ${display.variable} ${sans.variable}`}>
      <GwLoader />
      <GwMotion />
      <GwNav />
      <main>{children}</main>
      <GwFooter />

      {/* Always on screen: call and book */}
      <div className="gw-dock">
        <a className="gw-btn gw-btn-line" href={`tel:${TEL}`}>
          <span>Call {PHONE}</span>
        </a>
        <a className="gw-btn gw-btn-chrome" href="#book">
          <span>Book a detail</span>
        </a>
      </div>

      <GwChat />
      <a href="/demos" aria-label="Back to BizBuzz demos" className="gw-back">
        <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden>
          <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>BizBuzz</span>
      </a>
    </div>
  );
}
