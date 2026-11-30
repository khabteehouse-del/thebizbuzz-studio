import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "@/components/alder-ash/aa.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--aa-serif",
  display: "swap",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--aa-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alder & Ash | Demo preview",
  description: "Demo website for a modern continental restaurant, prepared by BizBuzz.",
  robots: { index: false, follow: false },
  openGraph: { title: "Alder & Ash | Demo preview", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#151412",
};

export default function AlderAshLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${serif.variable} ${sans.variable}`}>{children}</div>;
}
