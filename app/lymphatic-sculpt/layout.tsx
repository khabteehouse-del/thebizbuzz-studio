import type { Metadata, Viewport } from "next";
import { Albert_Sans, Fraunces } from "next/font/google";
import "@/components/lymph-sculpt/ls.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--ls-display",
  display: "swap",
});

const sans = Albert_Sans({
  subsets: ["latin"],
  variable: "--ls-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Lymphatic Sculpt Method | Private preview",
  description: "Private website preview prepared for The Lymphatic Sculpt Method.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#06121d",
};

export default function LymphaticSculptLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${display.variable} ${sans.variable}`}>{children}</div>;
}
