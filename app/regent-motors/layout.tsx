import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Cormorant_Garamond, Outfit } from "next/font/google";
import "@/components/regent-motors/rm.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--rm-display",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--rm-serif",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--rm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Regent Motors | Private preview",
  description: "Private website preview prepared for a luxury car dealership.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#05080a",
};

export default function RegentMotorsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      {children}
      <a
        href="/work#demos"
        aria-label="Back to BizBuzz demos"
        className="fixed bottom-24 left-3 z-[90] inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full border border-white/20 bg-black/75 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-white/85 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-black sm:w-auto sm:px-3.5 lg:bottom-5 lg:left-5"
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden>
          <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="hidden sm:inline">BizBuzz</span>
      </a>
    </div>
  );
}
