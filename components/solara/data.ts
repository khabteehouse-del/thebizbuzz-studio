/* SOLARA: fictional private island resort, a BizBuzz demo design.
   Every name, price and detail here is invented. */

export const BASE = "/solara";
export const IMG = "/images/solara";

export const nav = [
  { label: "The Island", href: `${BASE}/island`, hour: "06:00" },
  { label: "Villas", href: `${BASE}/villas`, hour: "08:00" },
  { label: "Experiences", href: `${BASE}/experiences`, hour: "10:30" },
  { label: "Pools", href: `${BASE}/pools`, hour: "14:00" },
  { label: "Spa", href: `${BASE}/spa`, hour: "17:30" },
  { label: "Dining", href: `${BASE}/dining`, hour: "20:00" },
];

export type Villa = {
  id: string;
  name: string;
  line: string;
  story: string;
  privacy: string;
  pool: string;
  size: string;
  guests: string;
  from: string;
  img: string;
  alt: string;
  amenities: string[];
};

export const villas: Villa[] = [
  {
    id: "overwater-villa",
    name: "Overwater Villa",
    line: "A daybed over the lagoon, the reef beneath your feet.",
    story:
      "Wake to light moving on the ceiling, reflected up from the water below. Slide the glass away, step down the teak ladder and you are swimming over the reef before breakfast arrives.",
    privacy: "Set at the far end of the jetty, angled so no neighbour looks onto your deck.",
    pool: "9 metre infinity pool that seems to pour straight into the lagoon",
    size: "210 m²",
    guests: "2 adults",
    from: "$2,400",
    img: `${IMG}/villa-daybed.webp`,
    alt: "Poolside daybed facing a line of overwater villas on a turquoise lagoon",
    amenities: ["Glass floor panel over the reef", "Ladder into the lagoon", "Outdoor rain shower", "Sunrise-facing deck", "Island host on call", "Snorkel kit in every villa"],
  },
  {
    id: "beach-residence",
    name: "Beach Residence",
    line: "Barefoot from bed to sand, with a pool of its own.",
    story:
      "A walled garden, a pavilion for long lunches and twenty steps of white sand that belong to no one else. The kind of villa where shoes stay in the wardrobe all week.",
    privacy: "Hidden behind a screen of palms and sea grape, with its own gate to the beach.",
    pool: "11 metre garden pool shaded by frangipani",
    size: "260 m²",
    guests: "2 adults, 1 child",
    from: "$2,900",
    img: `${IMG}/villa-bedroom.webp`,
    alt: "Villa bedroom opening onto a private pool, palms and the ocean",
    amenities: ["Private stretch of beach", "Garden dining pavilion", "Outdoor stone bath", "Children's daybed on request", "Bicycles for the island path", "Island host on call"],
  },
  {
    id: "sunset-pool-villa",
    name: "Sunset Pool Villa",
    line: "A west-facing living room made for the last light.",
    story:
      "Built for the hour when the whole island turns gold. A deep sofa, a sunken bar and a deck that faces the exact point where the sun meets the sea.",
    privacy: "The only villas on the west lagoon, reached by their own branch of the jetty.",
    pool: "14 metre lap pool facing due west",
    size: "320 m²",
    guests: "4 adults",
    from: "$3,800",
    img: `${IMG}/villa-lounge.webp`,
    alt: "Open living room with ivory sofas looking out to a sunset over the sea",
    amenities: ["Two bedrooms with sea views", "Dedicated butler", "Sunset deck with sunken bar", "Private dinner set-up", "Outdoor cinema on request", "Wine fridge chosen by our sommelier"],
  },
  {
    id: "island-retreat",
    name: "Island Retreat",
    line: "Two pavilions, one garden and a bath carved from stone.",
    story:
      "For families and friends who travel together but like their own space. Two pavilions joined by a garden, a private chef who plans the week with you and a treatment room of your own.",
    privacy: "A walled estate on the quiet north tip of the island, with its own boat landing.",
    pool: "20 metre pool with a shallow lounging ledge",
    size: "480 m²",
    guests: "6 adults",
    from: "$6,200",
    img: `${IMG}/villa-bath.webp`,
    alt: "Stone bathroom with a freestanding tub, rain shower and ocean view",
    amenities: ["Three bedrooms", "Private chef and butler", "In-villa spa treatment room", "Private boat landing", "Gym corner and yoga deck", "Arrival by private seaplane"],
  },
];

export const treatments = [
  { name: "Ocean Ritual", time: "120 min", note: "Coconut scrub, warm stone massage, reef salt bath." },
  { name: "Tide Massage", time: "90 min", note: "Long, slow strokes timed to the breath and the water below." },
  { name: "Island Renewal Facial", time: "75 min", note: "Marine botanicals, cool jade and a scalp ritual." },
];

export const restaurants = [
  {
    name: "Lumen",
    kind: "Overwater fine dining",
    note: "A seven course tasting menu of reef fish, island spice and Indian Ocean produce, served on a deck lit by lanterns.",
    hours: "Dinner, 7 pm to 11 pm",
  },
  {
    name: "Sand & Salt",
    kind: "Beach grill",
    note: "Line-caught fish and slow-roasted meats over coconut husk embers, eaten with your toes in the sand.",
    hours: "Lunch and dinner",
  },
  {
    name: "Morning Pavilion",
    kind: "All-day breakfast",
    note: "Tropical fruit, pastries from our own ovens and eggs any way you like them, until 3 pm.",
    hours: "7 am to 3 pm",
  },
];

export const experiences = [
  { name: "House reef snorkel", note: "Thirty metres from the beach, with a marine biologist on the first swim." },
  { name: "Sandbank picnic", note: "A private sandbank, a white canopy and a hamper, for as long as the tide allows." },
  { name: "Sunset dhoni cruise", note: "A traditional wooden boat, dolphins at dusk and a glass of something cold." },
  { name: "Paddleboard at sunrise", note: "Glassy water, a guide and the whole lagoon to yourselves." },
  { name: "Cinema under the stars", note: "A screen on the sand, cushions, blankets and popcorn made to order." },
  { name: "Private yoga", note: "Sessions on the ocean pavilion at sunrise or with the evening breeze." },
];
