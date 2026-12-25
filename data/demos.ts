/*
  Demo designs: sites we built as concept pieces to show what a finished
  BizBuzz site looks like in a given trade. Every name, price and contact
  detail inside them is fictional. They are not client work.

  To add a demo: build it under app/demo/<slug>, put one cover image in
  public/images/demos/, and add an entry here. It then appears in the
  Demos tab of the Work section on the home page and on /work.
*/
export type Demo = {
  id: string;
  name: string;
  category: string;
  blurb: string;
  image: string;
  href: string;
  tags: string[];
  /* Serve the cover file as is, skipping Vercel image resizing. */
  raw?: boolean;
  /* Badge text for a demo we want to push, e.g. "Featured 3D web". Featured demos are listed first. */
  featured?: string;
  /* Same badge on a normal size tile, without moving the demo up or making it large. */
  badge?: string;
};

export const demos: Demo[] = [
  {
    id: "don-chispa",
    name: "DON CHISPA Street Food",
    category: "Street food cart, USA",
    blurb:
      "A mouth-watering food cart site: a slanted blade drops down the screen as you scroll and lands on the menu, food pops out of its cards in 3D, and orders and party bookings go straight to WhatsApp.",
    image: "/images/demos/don-chispa.webp",
    href: "/don-chispa",
    raw: true,
    featured: "Featured 3D web",
    tags: ["3D layered hero", "Blade drop transition", "Order on WhatsApp", "Live party estimate", "Cart location schedule", "Call, chat and book bar"],
  },
  {
    id: "glossworks",
    name: "GLOSSWORKS Mobile Detailing",
    category: "Mobile car detailing, USA",
    blurb:
      "A scroll-driven car detailing site: scroll and one muddy performance sedan is polished to a mirror finish in front of you, with a live shine meter, 16 close-up detail shots, instant price estimator, monthly wash club and ZIP check.",
    image: "/images/demos/glossworks.webp",
    href: "/glossworks",
    raw: true,
    featured: "Featured 3D web",
    tags: ["Scroll to polish animation", "Live shine meter", "Instant price estimator", "Flame before and after", "Meet the crew", "Monthly wash club", "ZIP coverage check"],
  },
  {
    id: "blaze",
    name: "Blaze Pressure Co.",
    category: "Pressure washing, USA",
    blurb:
      "A scroll-driven pressure washing site: scroll and a jet wipes a dirty driveway clean in front of you, then a live price estimator, before and after slider, crew and instant quote form.",
    image: "/images/demos/blaze.webp",
    href: "/blaze",
    raw: true,
    badge: "Featured 3D web",
    tags: ["Scroll wash animation", "Instant price estimator", "Before and after slider", "Call and quote bar", "Chat helper"],
  },
  {
    id: "apx",
    name: "APX Athletic Club",
    category: "Premium gym and fitness club",
    blurb:
      "A dark, high energy club site: a 44 day challenge timeline, sideways program scroller, expert services, membership picker and free trial booking.",
    image: "/images/apx/hero.jpg",
    href: "/apx",
    tags: ["Single page", "44 day challenge", "Membership picker", "Full page motion"],
  },
  {
    id: "socal-sparkle",
    name: "SoCal Sparkle Cleaning",
    category: "Home cleaning, Los Angeles",
    blurb:
      "A bright, trustworthy cleaning site: a live price estimator, how it works, before and after proof and one-tap text and call.",
    image: "/images/socal-sparkle/hero.jpg",
    href: "/socal-sparkle",
    tags: ["Single page", "Price estimator", "Before and after", "Phone booking bar"],
  },
  {
    id: "alder-ash",
    name: "Alder & Ash",
    category: "Restaurant, modern continental",
    blurb:
      "A high-ticket restaurant site: live menu with dish photos, chef's table, private dining and reservations.",
    image: "/images/demos/alder-ash-chef.jpg",
    href: "/demo/alder-ash",
    tags: ["Single page", "Menu explorer", "Reservations", "Smooth scroll"],
  },
  {
    id: "fixora",
    name: "FIXORA",
    category: "Home repair and handyman, USA",
    blurb:
      "A premium home repair site for US homeowners: a clickable house explorer, 12 services, a scroll story, and phone call, text and booking bar.",
    image: "/images/fixora/hero.jpg",
    href: "https://fixora-pink.vercel.app/",
    tags: ["House explorer", "12 services", "Scroll story", "Phone booking bar"],
  },
  {
    id: "hydraglow",
    name: "HydraGlow Skin & Beauty Clinic",
    category: "Skin clinic, HydraFacial",
    blurb:
      "A calm, premium clinic site: a water ripple backdrop, treatment menu, masonry gallery and a guided booking form.",
    image: "/images/hydraglow/hero.jpg",
    href: "https://hydraglow-zeta.vercel.app/",
    tags: ["Treatment menu", "Gallery", "Booking form", "Water ripple motion"],
  },
  {
    id: "veridane",
    name: "Veridane University",
    category: "University, UK and USA credit transfer",
    blurb:
      "A prestige university site: a living photo wall hero, programmes, faculty, research, admissions and scholarships, with an admissions chat helper.",
    image: "/images/demos/veridane.webp",
    href: "/veridane",
    raw: true,
    tags: ["Photo wall hero", "Programmes", "Admissions", "Scholarships"],
  },
  {
    id: "regent-motors",
    name: "Regent Motors",
    category: "Luxury car dealership",
    blurb:
      "An ultra premium showroom site: a pinned horizontal car collection, finance calculator, test drive booking and cinematic transitions.",
    image: "/images/regent-motors/hero.jpg",
    href: "/regent-motors",
    tags: ["Single page", "Horizontal showcase", "Finance calculator", "Cinematic motion"],
  },
  {
    id: "solara",
    name: "SOLARA",
    category: "Private island resort, Maldives",
    blurb:
      "A five-star resort site where scrolling moves the island through one day: dawn colours, a live clock and a sun dial, night falling on dining.",
    image: "/images/demos/solara.webp",
    href: "/solara",
    raw: true,
    tags: ["Seven pages", "Day-to-night scroll", "Sun dial navigation", "Reservation enquiry"],
  },
  {
    id: "marias-wax-bar",
    name: "Maria's Wax Bar",
    category: "Waxing studio and academy",
    blurb:
      "A bold, playful waxing site: a live price builder, treatment menu, how it works, academy and one-tap booking.",
    image: "/images/marias-wax-bar/hero.jpg",
    href: "/marias-wax-bar",
    tags: ["Single page", "Price builder", "Treatment menu", "Phone booking bar"],
  },
  {
    id: "pretty-skin",
    name: "Pretty Skin Aesthetics",
    category: "Aesthetics and skin clinic",
    blurb:
      "A soft, premium clinic site: treatments, a before and after journey, and one-tap booking on phones.",
    image: "/images/pretty-jin/hero-desktop.webp",
    href: "/demo/pretty-skin",
    tags: ["Single page", "Treatment menu", "Phone booking bar", "Smooth scroll"],
  },
];
