import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "@/components/solara/solara.css";
import { Shell } from "@/components/solara/shell";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--sl-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--sl-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "SOLARA | Private Island Resort, Maldives", template: "%s | SOLARA" },
  description: "A private island resort and wellness sanctuary in the Maldives. A BizBuzz demo design.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e9",
};

export default function SolaraLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${serif.variable} ${sans.variable}`}>
      <Shell>{children}</Shell>
      <a
        href="/demos"
        aria-label="Back to BizBuzz demos"
        className="fixed bottom-5 left-3 z-[110] inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full border border-white/25 bg-[#0f2a3d]/80 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-white/90 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-[#0f2a3d] sm:w-auto sm:px-3.5 lg:left-5"
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden>
          <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="hidden sm:inline">BizBuzz</span>
      </a>
    </div>
  );
}
