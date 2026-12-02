import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "@/components/socal-sparkle/sc.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--sc-display",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--sc-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SoCal Sparkle Cleaning | Private preview",
  description: "Private website preview prepared for SoCal Sparkle Cleaning.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#eaf8f8",
};

export default function SocalSparkleLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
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
