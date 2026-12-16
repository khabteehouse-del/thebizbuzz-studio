import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "@/components/veridane/veridane.css";
import { VdNav } from "@/components/veridane/nav";
import { VdFooter } from "@/components/veridane/footer";
import { Assistant } from "@/components/veridane/assistant";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--vd-display",
  display: "swap",
});

const sans = Figtree({
  subsets: ["latin"],
  variable: "--vd-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Veridane University | Private preview", template: "%s | Veridane University" },
  description: "A fictional university website prepared by BizBuzz as a demo design.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#14305a",
};

export default function VeridaneLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`vd-root ${display.variable} ${sans.variable}`}>
      <VdNav />
      <main>{children}</main>
      <VdFooter />
      <Assistant />
      <a
        href="/demos"
        aria-label="Back to BizBuzz demos"
        className="fixed bottom-5 left-3 z-[110] inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full border border-white/25 bg-black/55 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-white/90 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-black sm:w-auto sm:px-3.5 lg:left-5"
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden>
          <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="hidden sm:inline">BizBuzz</span>
      </a>
    </div>
  );
}
