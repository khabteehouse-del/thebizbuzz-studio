import { MizarFlagship } from "@/components/sections/mizar-flagship";
import { VoyagerFeature } from "@/components/sections/voyager-feature";
import { AccentuateStrip } from "@/components/sections/accentuate-strip";
import { AcademyStrip } from "@/components/sections/academy-strip";
import { Hero } from "@/components/sections/hero";
import { site } from "@/data/site";
import { Intro } from "@/components/sections/intro";
import { EventReel } from "@/components/sections/event-reel";
import { Tracks } from "@/components/sections/tracks";
import { Pillars } from "@/components/sections/pillars";
import { ToolsStrip } from "@/components/sections/tools-strip";
import { Work } from "@/components/sections/work";
import { DemoStrip } from "@/components/sections/demo-strip";
import { BlogStrip } from "@/components/sections/blog-strip";
import { Approach } from "@/components/sections/approach";
import { SpecialistStrip } from "@/components/sections/specialist-strip";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { faq } from "@/data/content";

/* Re-check hourly so the featured blog tile expires on time without a redeploy. */
export const revalidate = 3600;

export const metadata = {
  title: { absolute: site.seoTitle },
  alternates: { canonical: "/" },
};

/* The two things we sell, described only with what is already on the site. */
const provider = { "@type": "Organization", name: "The Biz Buzz", url: site.url };
const areaServed = [
  { "@type": "Country", name: "Pakistan" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "United States" },
];
const serviceSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital marketing",
    serviceType: "Digital marketing",
    description:
      "Local search and Google Business Profile optimisation, social media management and content for growing brands.",
    provider,
    areaServed,
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI solutions",
    serviceType: "AI solutions",
    description:
      "AI-integrated websites, enterprise AI dashboards, document agents and self-hosted retrieval systems built to production standard.",
    provider,
    areaServed,
  },
];

/* Same questions and answers as the visible FAQ section, so Google can show them. */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/*
  Order matters here. Tracks now sits second, right after the hero, so
  a visitor hits the actionable fork immediately. Intro's positioning
  copy follows to reinforce whichever side they land on, rather than
  sitting as abstract text before any decision point.
*/

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Hero />
      <Tracks />
      <EventReel />
      <Intro />
      <Pillars />
      <MizarFlagship />
      <VoyagerFeature />
      <AcademyStrip />
      <ToolsStrip />
      <DemoStrip />
      <Work />
      <BlogStrip />
      <Approach />
      <SpecialistStrip />
      <Faq />
      <Cta />
      <AccentuateStrip />
    </>
  );
}