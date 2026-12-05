import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import "@/components/lymph-sculpt/ls.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--ls-display",
  display: "swap",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--ls-script",
  display: "swap",
});

const sans = Jost({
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
  themeColor: "#fbf3ea",
};

export default function LymphaticSculptLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${display.variable} ${script.variable} ${sans.variable}`}>{children}</div>;
}
