export const PHONE = "(480) 555-0187";
export const TEL = "+14805550187";

export const nav = [
  { label: "Packages", href: "#packages" },
  { label: "Details", href: "#details" },
  { label: "Price check", href: "#estimate" },
  { label: "Club", href: "#club" },
  { label: "Coverage", href: "#coverage" },
];

export const stages = ["Muddy", "Lifting", "Polishing", "Mirror"];

export const packages = [
  {
    id: "express",
    name: "Express Gloss",
    from: 89,
    tag: "Weekly favorite",
    text: "A careful hand wash that brings the shine back between big details.",
    list: ["Foam and hand wash", "Wheels, tyres and arches", "Door jambs wiped", "Glass inside and out", "Spray sealant, 4 weeks"],
  },
  {
    id: "full",
    name: "Full Detail",
    from: 229,
    tag: "Most booked",
    text: "Inside and out, top to bottom. The one we recommend for most cars.",
    list: ["Everything in Express", "Clay bar paint decon", "One step machine polish", "Steam clean and deep vacuum", "Leather clean and condition", "Sealant, 6 months"],
  },
  {
    id: "ceramic",
    name: "Ceramic Shield",
    from: 649,
    tag: "Showroom finish",
    text: "Paint correction and a ceramic coating that beads water like glass.",
    list: ["Everything in Full Detail", "Multi stage paint correction", "2 year ceramic coating", "Wheel face and glass coating", "Free maintenance wash at 30 days"],
  },
];

export type PkgId = "express" | "full" | "ceramic";

export const vehicles = [
  { id: "compact", name: "Compact", m: 1 },
  { id: "sedan", name: "Sedan or coupe", m: 1.12 },
  { id: "suv", name: "SUV or crossover", m: 1.3 },
  { id: "truck", name: "Truck or van", m: 1.42 },
  { id: "perf", name: "Performance or lowered", m: 1.55 },
];

export const conditions = [
  { id: "light", name: "Light dust", m: 1, note: "Weekly dust and water spots" },
  { id: "grime", name: "Road grime", m: 1.15, note: "A few weeks of dirt and bugs" },
  { id: "mud", name: "Heavy mud", m: 1.35, note: "Caked on mud and sand" },
];

export const addons = [
  { id: "engine", label: "Engine bay clean", v: 60 },
  { id: "lights", label: "Headlight restore", v: 75 },
  { id: "pet", label: "Pet hair removal", v: 50 },
  { id: "odor", label: "Odor treatment", v: 45 },
  { id: "wheels", label: "Wheel ceramic coat", v: 120 },
];

export const outside = [
  { img: "ext-1", t: "Wheels and calipers", d: "Brake dust lifted out of every spoke." },
  { img: "ext-2", t: "Grille and lights", d: "Clear headlights, clean grille slats." },
  { img: "ext-3", t: "Hood and paint", d: "Deep gloss with water beading on top." },
  { img: "ext-4", t: "Mirrors and doors", d: "Swirl free reflections down the side." },
  { img: "ext-5", t: "Exhaust and rear", d: "Tips polished, bumper edges hand finished." },
  { img: "ext-6", t: "Tail lights", d: "Crystal clear lenses, sealed paint around them." },
  { img: "ext-7", t: "Machine polish", d: "Swirls and haze polished out panel by panel." },
  { img: "ext-8", t: "Foam wash", d: "Thick foam lifts dirt before a hand touches paint." },
];

export const inside = [
  { img: "int-1", t: "Dashboard", d: "Screens, vents and trim wiped and sealed." },
  { img: "int-2", t: "Trunk", d: "Vacuumed, wiped and fresh." },
  { img: "int-3", t: "Engine bay", d: "Degreased and dressed, safely." },
  { img: "int-4", t: "Rear seats", d: "Deep cleaned, stain free, conditioned." },
  { img: "int-5", t: "Door panels", d: "Every switch, speaker and seam cleaned." },
  { img: "int-6", t: "Console", d: "Gear selector and buttons, spotless." },
  { img: "int-7", t: "Instrument cluster", d: "Fingerprint free displays." },
  { img: "int-8", t: "Front seats", d: "Leather cleaned, softened and protected." },
];

export const plans = [
  {
    id: "keep",
    name: "Keep It Clean",
    price: 79,
    text: "Two maintenance washes a month, done in your driveway.",
    list: ["2 hand washes per month", "Wheels and glass included", "Same day rescheduling", "Pause or cancel anytime"],
  },
  {
    id: "mirror",
    name: "Mirror Club",
    price: 149,
    text: "Four washes a month plus a full detail every quarter.",
    list: ["4 hand washes per month", "Quarterly Full Detail included", "Priority booking, same week", "10 percent off ceramic and add-ons"],
    hot: true,
  },
];

export const steps = [
  { n: "01", t: "Pick a time", d: "Choose a package and a window. We confirm by text within the hour on working days.", b: "Same week slots" },
  { n: "02", t: "We roll up", d: "A detailer arrives in a fully equipped van with its own water tank and power. Nothing needed from you.", b: "Own water and power" },
  { n: "03", t: "Walk the shine", d: "We walk the car with you in the sun. If a spot is missed, we fix it on the spot, free.", b: "Free touch up promise" },
];

export const reviews = [
  { name: "Tyler M.", where: "Scottsdale", tag: "Ceramic Shield", text: "My car looked tired after a dusty summer. Now the paint is deeper than the day I bought it, and water just rolls off." },
  { name: "Ana P.", where: "Tempe", tag: "Full Detail", text: "They came to my office parking lot while I worked. Seats, carpets, everything smelled and looked new when I walked out." },
  { name: "Jordan K.", where: "Chandler", tag: "Mirror Club", text: "I stopped thinking about washing the car. The van just shows up, and it is spotless every single time." },
];

export const areas = [
  "Scottsdale", "Tempe", "Chandler", "Gilbert", "Mesa", "Paradise Valley",
  "Phoenix", "Ahwatukee", "Fountain Hills", "Cave Creek", "Queen Creek", "Glendale",
];

export const qa = [
  { q: "price", a: "Use the price check. Pick your vehicle, package and how dirty it is and you get a range in seconds.", link: { href: "#estimate", label: "Open price check" } },
  { q: "ceramic", a: "Ceramic Shield includes paint correction and a 2 year coating. Most cars need a full day, we do it at your place.", link: { href: "#packages", label: "See packages" } },
  { q: "area", a: "We cover the Phoenix Valley. Type your ZIP in the coverage box to check your street.", link: { href: "#coverage", label: "Check my ZIP" } },
  { q: "book", a: "Most weeks have openings within 2 to 4 days. Send a request and a detailer confirms by text.", link: { href: "#book", label: "Book a detail" } },
  { q: "club", a: "Mirror Club is four washes a month plus a quarterly full detail. Pause or cancel anytime.", link: { href: "#club", label: "See the Club" } },
];
