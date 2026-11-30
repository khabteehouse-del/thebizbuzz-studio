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
  return <div className={`${display.variable} ${sans.variable}`}>{children}</div>;
}
