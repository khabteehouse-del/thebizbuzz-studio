import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, Syne } from "next/font/google";
import "@/components/brias-wax-bar/bw.css";

const display = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--bw-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--bw-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--bw-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bria's Wax Bar | Private preview",
  description: "Private website preview prepared for Bria's Wax Bar.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#0e0116",
};

export default function BriasWaxBarLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${display.variable} ${serif.variable} ${sans.variable}`}>{children}</div>;
}
