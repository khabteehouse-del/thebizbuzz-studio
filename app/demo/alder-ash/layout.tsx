import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Geist } from "next/font/google";
import "@/components/alder-ash/aa.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--aa-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--aa-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alder & Ash | Demo preview",
  description: "Demo website for a modern continental restaurant, prepared by BizBuzz.",
  robots: { index: false, follow: false },
  openGraph: { title: "Alder & Ash | Demo preview", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#070d0b",
};

export default function AlderAshLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${serif.variable} ${sans.variable}`}>{children}</div>;
}
