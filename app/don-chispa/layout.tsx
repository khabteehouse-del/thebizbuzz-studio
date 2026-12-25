import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/components/don-chispa/chispa.css";
import { PHONE, TEL, WA_HELLO, img, nav } from "@/components/don-chispa/data";
import { CallIcon, CartIcon, ChatIcon } from "@/components/don-chispa/icons";

const sign = localFont({ src: "./fonts/chango-latin-400-normal.woff2", variable: "--dc-sign", display: "swap" });
const brush = localFont({ src: "./fonts/yellowtail-latin-400-normal.woff2", variable: "--dc-brush", display: "swap" });
const sans = localFont({ src: "./fonts/rubik-latin-wght-normal.woff2", weight: "300 900", variable: "--dc-sans", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "DON CHISPA Street Food | Private preview" },
  description: "A fictional street food cart website prepared by BizBuzz as a demo design.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = { themeColor: "#ffd200" };

export default function DonChispaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`dc-root ${sign.variable} ${brush.variable} ${sans.variable}`}>
      <header className="dc-head">
        <div className="dc-head-in">
          <a href="#top" className="dc-logo" aria-label="Don Chispa, back to top">
            <img src={img("logo")} alt="Don Chispa" width={1000} height={736} />
          </a>
          <nav aria-label="Page sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
          <a className="dc-head-call" href={`tel:${TEL}`}><CallIcon /> {PHONE}</a>
        </div>
        <div className="dc-awning" aria-hidden />
      </header>
      <main>{children}</main>
      <footer className="dc-foot">
        <div className="dc-wrap">
          <p className="dc-foot-links">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
            <a href="#book">Book the cart</a>
          </p>
          <p>
            &copy; 2026 DON CHISPA. Fictional brand with sample prices, places and reviews. Concept design by BizBuzz.
          </p>
        </div>
      </footer>
      <div className="dc-dock">
        <a href={`tel:${TEL}`}><CallIcon /> Call</a>
        <a href={WA_HELLO} target="_blank" rel="noopener noreferrer"><ChatIcon /> WhatsApp</a>
        <a href="#book"><CartIcon /> Book</a>
      </div>
      <a href="/demos" className="dc-back" aria-label="Back to BizBuzz demos">&larr; BizBuzz</a>
    </div>
  );
}
