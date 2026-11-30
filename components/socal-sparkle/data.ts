export const brand = {
  name: "SoCal Sparkle",
  full: "SoCal Sparkle Cleaning",
  phone: "(626) 234-7198",
  phoneHref: "tel:+16262347198",
  smsNumber: "+16262347198",
  insta: "@SoCalSparkleCleaning",
  instaHref: "https://instagram.com/SoCalSparkleCleaning",
  since: 2019,
};

export type ServiceId = "basic" | "deep" | "move" | "airbnb";

export const sizes = ["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "4+ bedrooms"] as const;

export type Service = {
  id: ServiceId;
  name: string;
  tag: string;
  blurb: string;
  prices: number[];
  list: string[];
  badge?: string;
};

/* Prices from the client flyer. Basic Clean 3 BR and 4+ BR full prices are
   assumed (flyer shows only the weekly rate) and must be confirmed. */
export const services: Service[] = [
  {
    id: "basic",
    name: "Basic Clean",
    tag: "Weekly or one time",
    blurb: "The fresh-home reset. Perfect to keep a busy place feeling like new.",
    prices: [99, 99, 135, 175, 225],
    list: [
      "Kitchen counters, sink and appliance fronts",
      "Bathrooms scrubbed and sanitized",
      "Dusting of all reachable surfaces",
      "Floors vacuumed and mopped",
      "Beds made, trash taken out",
    ],
    badge: "Most booked",
  },
  {
    id: "deep",
    name: "Deep Clean",
    tag: "Top to bottom",
    blurb: "Every corner, every edge. For first visits, big events or a true fresh start.",
    prices: [170, 170, 240, 320, 420],
    list: [
      "Everything in Basic Clean",
      "Baseboards, door frames and vents",
      "Inside microwave and cabinet fronts",
      "Grout, tub and tile detail scrub",
      "Window sills and tracks wiped",
    ],
  },
  {
    id: "move",
    name: "Move Out / In",
    tag: "Empty home reset",
    blurb: "Hand over keys with confidence, or walk into a place that is truly spotless.",
    prices: [210, 210, 300, 420, 540],
    list: [
      "Full deep clean of an empty home",
      "Inside cabinets, drawers and closets",
      "Inside oven and refrigerator wipe",
      "Walls spot cleaned, fixtures polished",
      "Ready for inspection or new furniture",
    ],
  },
  {
    id: "airbnb",
    name: "Airbnb Turnover",
    tag: "For hosts",
    blurb: "Fast, photo-ready turnovers between guests. Five-star reviews start here.",
    prices: [85, 100, 130, 165, 165],
    list: [
      "Full reset between every guest stay",
      "Linens changed, beds hotel-made",
      "Bathrooms and kitchen sanitized",
      "Restock of guest essentials",
      "Photo of finished home after each visit",
    ],
  },
];

export const addons = [
  { id: "oven", name: "Inside oven", price: 30, qty: false },
  { id: "fridge", name: "Inside fridge", price: 25, qty: false },
  { id: "laundry", name: "Laundry (per load)", price: 18, qty: true },
] as const;

export const faqs = [
  {
    q: "How do I book?",
    a: "Text us at (626) 234-7198 with your home size and the service you want. We reply within the hour and lock in a time that suits you.",
  },
  {
    q: "Are you licensed, bonded and insured?",
    a: "Yes. Every SoCal Sparkle cleaner is vetted, and every visit is covered, so you can relax while we work.",
  },
  {
    q: "Do I need to be home?",
    a: "No. Many clients give us a door code or leave a key. You are welcome to stay too. Either way works.",
  },
  {
    q: "Do you bring supplies?",
    a: "We bring everything: products, tools and equipment. If you prefer your own products, just tell us.",
  },
  {
    q: "How is the price decided?",
    a: "Flat prices by service and home size, shown in the estimator above. Add-ons are listed up front. No hidden fees.",
  },
  {
    q: "What if something is not perfect?",
    a: "Tell us within 24 hours and we come back to make it right.",
  },
];

export const reviews = [
  {
    name: "Sarah",
    place: "Pasadena",
    text: "The apartment has never looked this good. Fast replies, fair price, and the team was lovely.",
  },
  {
    name: "Marcus",
    place: "DTLA",
    text: "Booked a deep clean before guests arrived. Spotless, on time, and zero stress. Booking again.",
  },
  {
    name: "Emily",
    place: "Pasadena",
    text: "Weekly service has changed my life. I come home to a fresh space every single time.",
  },
];

export const areas = [
  "Downtown LA",
  "Santa Monica",
  "Pasadena",
  "Burbank",
  "Hollywood",
  "Silver Lake",
  "Beverly Hills",
  "West LA",
  "Glendale",
  "Long Beach",
];

export const steps = [
  { n: "01", t: "Text us", d: "Tell us your home size and the clean you want. We answer within the hour." },
  { n: "02", t: "Lock your price", d: "Flat, clear pricing. Pick a time that fits your week." },
  { n: "03", t: "Come home to sparkle", d: "Our team arrives with everything needed. You walk into a fresh, spotless home." },
];

export const trust = [
  "Licensed",
  "Bonded",
  "Insured",
  "500+ families served",
  "Family owned since 2019",
  "We reply within the hour",
];
