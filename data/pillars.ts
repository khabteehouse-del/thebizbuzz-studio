/*
  The four service pillars. Every existing service page belongs to exactly
  one pillar; no service URL changes. This file holds plain text only (no
  imports), so the nav and footer can use it without pulling in service data.
*/

export type Pillar = {
  slug: string;
  name: string;
  tagline: string;
  positioning: string;
  /* Three or four short capabilities for the overview cards */
  capabilities: string[];
  /* Service ids from data/services.ts, in display order */
  serviceIds: string[];
  /* The service whose banner picture represents the pillar */
  bannerId: string;
  flagship?: boolean;
  /* Finished banner picture; pillars without one show a drawn banner */
  banner?: { src: string; alt: string };
  /* One line of proof shown on the overview card */
  proof?: string;
  seoTitle: string;
  seoDescription: string;
};

/* Brief order: this is the order of the nav dropdown and of the previous / next loop. */
export const pillars: Pillar[] = [
  {
    slug: "brand-and-creative",
    name: "Brand & Creative",
    tagline: "Build a distinctive brand that people recognize and remember.",
    positioning:
      "We build cohesive brand identities and creative communication systems that help businesses establish a recognizable market presence.",
    capabilities: [
      "Brand identity and strategy",
      "Creative direction and graphic design",
      "Content, video and social media",
      "YouTube and UGC ad content",
    ],
    serviceIds: ["brand", "social-media", "ai-content", "ugc-ads", "youtube"],
    bannerId: "brand",
    banner: {
      src: "/images/banners/pillar-brand-and-creative.jpg",
      alt: "A woman pins a printed brand board to a corkboard while a young man studies a printed logo proof beside her, in a sunlit print studio.",
    },
    seoTitle: "Brand & Creative Services",
    seoDescription:
      "Brand identity, creative direction, content and social media from BizBuzz, so your business has a recognizable presence in the market.",
  },
  {
    slug: "digital-experiences",
    name: "Digital Experiences",
    tagline: "Turn your digital presence into a business asset.",
    positioning:
      "We design and develop custom digital experiences that combine aesthetics, usability and business functionality.",
    capabilities: [
      "Custom website design and development",
      "Websites that convert",
      "UI and UX design",
      "Product and app interfaces",
    ],
    serviceIds: ["web", "local-web"],
    bannerId: "web",
    banner: {
      src: "/images/banners/pillar-digital-experiences.jpg",
      alt: "A man and a woman lean toward a large monitor showing a blue interface layout, with the same layout on a phone beside it, in a bright design studio.",
    },
    flagship: true,
    seoTitle: "Digital Experiences: Websites, UI and UX",
    seoDescription:
      "Custom websites, UI and UX design and product interfaces from BizBuzz, built to look sharp and to bring in enquiries.",
  },
  {
    slug: "ai-and-business-automation",
    name: "AI & Business Automation",
    tagline: "Make intelligent technology work for your business.",
    positioning:
      "We build practical AI-powered systems that automate operations, improve customer interactions and solve specific business problems.",
    capabilities: [
      "Custom AI solutions",
      "AI agents and intelligent assistants",
      "Workflow automation and integrations",
      "Mizar voice assistant",
    ],
    serviceIds: ["mizar", "ai"],
    bannerId: "ai",
    flagship: true,
    proof: "Built by us: Mizar, FluxorX, PulsarIQ, VeriDoc and DentiVue.",
    seoTitle: "AI & Business Automation",
    seoDescription:
      "Custom AI solutions, AI agents, workflow automation and the Mizar voice assistant, built by BizBuzz to solve specific business problems.",
  },
  {
    slug: "search-and-local-growth",
    name: "Search & Local Growth",
    tagline: "Get discovered. Attract customers. Grow your market presence.",
    positioning:
      "We help businesses improve search visibility, strengthen local presence and generate qualified opportunities.",
    capabilities: [
      "Google Business Profile",
      "Local search and maps",
      "SEO and answer engine optimization",
      "Growth marketing and reviews",
    ],
    serviceIds: ["gbp", "local-seo", "reviews", "geo-aeo", "growth"],
    bannerId: "gbp",
    seoTitle: "Search & Local Growth",
    seoDescription:
      "Google Business Profile, local search, SEO and growth marketing from BizBuzz, so nearby customers find you and contact you.",
  },
];

export function getPillar(slug: string) {
  return pillars.find((p) => p.slug === slug);
}

export function pillarOfService(id: string) {
  return pillars.find((p) => p.serviceIds.includes(id));
}
