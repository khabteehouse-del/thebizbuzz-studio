import type { Metadata, Viewport } from "next";
import { Big_Shoulders_Display, Cormorant_Garamond, Outfit } from "next/font/google";
import "@/components/regent-motors/rm.css";

const display = Big_Shoulders_Display({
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
  return <div className={`${display.variable} ${serif.variable} ${sans.variable}`}>{children}</div>;
}
