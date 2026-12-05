import type { Metadata } from "next";
import Script from "next/script";
import { Space_Grotesk, Geist } from "next/font/google";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SiteChrome } from "@/components/shared/site-chrome";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Cursor } from "@/components/shared/cursor";
import { Grain } from "@/components/shared/grain";
import { GbpWidget } from "@/components/tools/gbp-widget";
import { AcademyFloat } from "@/components/shared/academy-float";
import { OffscreenPause } from "@/components/shared/offscreen-pause";
import { site, socialLinks } from "@/data/site";
import "./globals.css";

/*
  next/font/google needs a live connection to fonts.gstatic.com at
  build/dev time. If that's blocked on your machine or network (some
  ISPs/firewalls/antivirus block it for Node specifically), dev will
  crash with a 500 even though the real font renders fine elsewhere
  (e.g. on Vercel's build servers for production). If that happens
  locally, see the fallback stacks already wired into globals.css
  (--font-sans/--font-display) as the escape hatch, or self-host the
  two font files via next/font/local instead of next/font/google.
*/

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-family",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.seoDescription,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.seoDescription,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [
      {
        url: "/images/og/home.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name}, ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.seoDescription,
    images: ["/images/og/home.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "yvby638ucQqLtFLQVAitAmDg_zh_K1xif3WSyw5tnIE",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Biz Buzz",
  alternateName: "Biz Buzz",
  url: site.url,
  logo: `${site.url}/images/logo/logo.png`,
  description: site.description,
  email: site.email,
  address: [
    { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+923133330908",
    email: site.email,
    contactType: "customer service",
    areaServed: ["AE", "PK"],
    availableLanguage: "en",
  },
  sameAs: socialLinks.map((link) => link.href),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  alternateName: "The Biz Buzz",
  url: site.url,
  inLanguage: "en",
  description: site.seoDescription,
  publisher: { "@type": "Organization", name: "The Biz Buzz", url: site.url },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${geist.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NR2FWM8L');`}
        </Script>

        {/*
          GA4 is configured inside Tag Manager, so it is not loaded a second
          time here. Loading it directly as well counted every visit twice
          and added about 175 KB of script.
        */}

        {/* Organization schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* WebSite schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Repeat visit in this browser session: the home opening film is skipped, before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'try{if(sessionStorage.getItem("bb-intro"))document.documentElement.setAttribute("data-bb-seen","1")}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-dvh bg-ink text-paper antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NR2FWM8L"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/*
          SiteChrome renders the BizBuzz shell everywhere except /demo pages.
          The floating widget stays outside the transformed wrapper on purpose.
          A transform on an ancestor turns position: fixed into position:
          absolute relative to that ancestor, which made the panel page-sized
          and blank on phones.
        */}
        <SiteChrome
          top={
            <>
              <SmoothScroll />
              <ScrollProgress />
              <OffscreenPause />
              <Grain />
              <Cursor />
              <Nav />
            </>
          }
          bottom={<Footer />}
          floating={
            <>
              <GbpWidget />
              <AcademyFloat />
            </>
          }
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}